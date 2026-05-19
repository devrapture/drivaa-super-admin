import { DotsIcon } from "@/components/icons/dots-icon";
import { cn } from "@/lib/utils";
import type { GetBlogPostsResponse } from "@/types/common";
import {
  ActionIcon,
  Badge,
  Box,
  Menu,
  Modal,
  ScrollArea,
  Stack,
  Table,
  Text,
  Title,
} from "@mantine/core";
import { format, parseISO } from "date-fns";
import Image from "next/image";
import { useState } from "react";
import { postTableHeading } from "./extras";
import UpdatePostModal from "./update-post-modal";
import { useArchivePost } from "@/hooks/mutate/use-create-post";

type Props = {
  data: GetBlogPostsResponse["data"]["posts"]["data"];
};

const PostTable = ({ data }: Props) => {
  const [opened, setOpened] = useState(false);
  const [updateOpened, setUpdateOpened] = useState(false);
  const [selectedPost, setSelectedPost] = useState<
    GetBlogPostsResponse["data"]["posts"]["data"][number] | null
  >(null);
  const [archivingId, setArchivingId] = useState<number | null>(null);
  const { mutate: archivePost, isPending: isArchiving } = useArchivePost(() =>
    setArchivingId(null),
  );

  const handleOpenUpdate = (
    post: GetBlogPostsResponse["data"]["posts"]["data"][number],
  ) => {
    setSelectedPost(post);
    setUpdateOpened(true);
  };

  const handleArchive = (id?: number) => {
    if (!id) return;
    setArchivingId(id);
    const formData = new FormData();
    formData.append("id", id.toString());
    archivePost(formData);
  };

  const rows = data?.map((post, index) => (
    <tr
      key={post?.id}
      className={cn("border-b border-[#F5F5F5]", {
        "border-0": index === data?.length - 1,
      })}
    >
      <td className="text-dark2 px-6 py-4 text-base font-medium -tracking-[0.7px]">
        {post?.title}
      </td>
      <td className="text-dark2 px-6 py-4 text-base font-medium -tracking-[0.7px]">
        {post?.category}
      </td>
      <td>
        <Badge
          className={cn("h-10 text-sm font-medium -tracking-[1px]", {
            "bg-[#00C24733] text-[#00C247]": post?.status === "published",
            "bg-[#004CE833] text-[#004CE8]": post?.status === "draft",
          })}
        >
          {post?.status}
        </Badge>
      </td>
      <td className="text-dark2 px-6 py-4 text-base font-medium -tracking-[0.7px]">
        {format(parseISO(post?.created_at), "do MMMM yyyy")}
      </td>
      <td>
        <Menu trigger="hover">
          <Menu.Target>
            <ActionIcon variant="transparent">
              <DotsIcon />
            </ActionIcon>
          </Menu.Target>
          <Menu.Dropdown>
            <Menu.Item
              onClick={() => {
                setSelectedPost(post);
                setOpened(true);
              }}
            >
              View Post
            </Menu.Item>
            <Menu.Item onClick={() => handleOpenUpdate(post)}>Update</Menu.Item>
            {post?.status !== "archived" && (
              <Menu.Item
                onClick={() => handleArchive(post?.id)}
                disabled={isArchiving && archivingId === post?.id}
              >
                {isArchiving && archivingId === post?.id
                  ? "Archiving..."
                  : "Archive"}
              </Menu.Item>
            )}
          </Menu.Dropdown>
        </Menu>
      </td>
    </tr>
  ));

  return (
    <>
      <Modal
        opened={opened}
        onClose={() => setOpened(false)}
        size="lg"
        centered
      >
        <Stack>
          <Title order={3}>{selectedPost?.title}</Title>
          <Text color="dimmed">Category: {selectedPost?.category}</Text>
          {selectedPost?.image ? (
            <div className="relative h-52 w-full overflow-hidden rounded-lg">
              <Image
                src={selectedPost.image}
                alt={selectedPost.title ?? "Post image"}
                fill
                className="object-cover"
              />
            </div>
          ) : null}
          <Badge
            className={cn("h-10 text-sm font-medium -tracking-[1px]", {
              "bg-[#00C24733] text-[#00C247]":
                selectedPost?.status === "published",
              "bg-[#004CE833] text-[#004CE8]": selectedPost?.status === "draft",
            })}
          >
            {selectedPost?.status}
          </Badge>
          <div className="mt-4">
            <ScrollArea
              h={220}
              className="rounded-lg border border-gray-100 p-3"
            >
              <Box
                className="prose prose-sm max-w-none"
                dangerouslySetInnerHTML={{
                  __html: selectedPost?.content ?? "",
                }}
              />
            </ScrollArea>
          </div>
        </Stack>
      </Modal>

      <UpdatePostModal
        opened={updateOpened}
        post={selectedPost}
        onClose={() => {
          setUpdateOpened(false);
          setSelectedPost(null);
        }}
      />

      <Table.ScrollContainer minWidth={0} maxHeight={450}>
        <Table
          highlightOnHover
          stickyHeader
          classNames={{
            th: "bg-[#EFF5FF] text-primary font-semibold h-[67px]",
          }}
        >
          <Table.Thead>
            <Table.Tr>
              {postTableHeading.map((heading, index) => (
                <Table.Th
                  key={`post-table-heading-${index}`}
                  className={cn({
                    "pl-6": index === 0,
                  })}
                >
                  {heading}
                </Table.Th>
              ))}
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>{rows}</Table.Tbody>
        </Table>
      </Table.ScrollContainer>
    </>
  );
};

export default PostTable;

