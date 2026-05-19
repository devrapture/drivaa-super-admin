import Empty from "@/components/common/empty";
import type { GarageFetchResponseById } from "@/types/common";
import { Group, Rating, Stack, Text } from "@mantine/core";
import { format, parseISO } from "date-fns";

type Props = {
  reviews?: GarageFetchResponseById["data"]["garage_review"];
  averageRating?: number;
};

const ReviewsTab = ({ reviews, averageRating }: Props) => {
  if (!reviews?.length) return <Empty />;
  return (
    <Stack
      gap={20}
      className="rounded-[8px] border border-[#F5F5F5] px-6 py-[26px]"
    >
      <Group className="justify-between">
        <Stack gap={10}>
          <Text className="text-sm font-medium -tracking-[1px] text-[#0D0C22]">
            Customer’s Reviews
          </Text>
          <Text className="text-dark1 text-[40px] leading-[44px] font-bold -tracking-[0.05em]">
            {averageRating?.toFixed(1)}
          </Text>
        </Stack>
        <Stack gap={10}>
          <Rating value={averageRating} readOnly />
          <Text className="text-xs leading-[15px] font-medium -tracking-[0.6px] text-[#858585]">
            ({reviews?.length} Reviews)
          </Text>
        </Stack>
      </Group>
      <Stack gap={20} className="divide-y-[3px] divide-[#DEE7F8]">
        {reviews?.map((review, index) => (
          <Stack gap={12} key={`review-${index}`} className="pb-[57px]">
            <Text className="text-dark3 text-xs leading-[15px] font-semibold -tracking-[0.6px]">
              {" "}
              {format(parseISO(review?.created_at), "do MMMM yyyy")}
            </Text>
            <Rating value={Number(review?.rating)} readOnly />
            <Group gap={12}>
              <Text className="text-dark1 text-base leading-[22px] font-medium -tracking-[0.7px]">
                {review?.user?.name}
              </Text>
            </Group>
            <Text className="text-dark2 text-[14px] leading-[18px] font-normal -tracking-[0.7px]">
              {review?.comment}
            </Text>
          </Stack>
        ))}
      </Stack>
    </Stack>
  );
};

export default ReviewsTab;

