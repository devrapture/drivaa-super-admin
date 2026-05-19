import { env } from "@/env";

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const pageParam = searchParams.get("page") ?? "1";
    try {
        const authHeader = request.headers.get("Authorization");

        const response = await fetch(
            `${env.NEXT_PUBLIC_API_URL}/admin/mechanic/fetch?page=${pageParam}`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: authHeader ?? "",
                },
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
