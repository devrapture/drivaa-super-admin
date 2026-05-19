import { env } from "@/env";

export async function GET(
    request: Request,
    { params }: { params: Promise<{ slug: string }> },
) {
    const { slug } = await params;
    try {
        const authHeader = request.headers.get("Authorization");
        const response = await fetch(
            `${env.NEXT_PUBLIC_API_URL}/admin/garage/activate`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: authHeader ?? "",
                },
                body: JSON.stringify({
                    id: slug,
                }),
            },
        );
        if (!response.ok) {
            return Response.json(
                { message: response?.statusText },
                {
                    status: response?.status,
                },
            );
        }

        const data: unknown = await response.json();
        return Response.json({
            // @ts-expect-error type error
            // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
            data: data?.data,
        });
    } catch {
        return Response.json({
            success: false,
            message: "Internal server error",
        });
    }
}
