export default async (request) => {
    try {
        const url = new URL(request.url);

        const type = url.searchParams.get("type") || "popular";
        const query = url.searchParams.get("query") || "";

        const token = process.env.TMDB_ACCESS_TOKEN;

        if (!token) {
            return new Response(
                JSON.stringify({
                    error: "TMDB_ACCESS_TOKEN is not configured"
                }),
                {
                    status: 500,
                    headers: {
                        "Content-Type": "application/json"
                    }
                }
            );
        }

        let tmdbUrl;

        if (type === "search") {
            tmdbUrl =
                `https://api.themoviedb.org/3/search/movie?query=${encodeURIComponent(query)}`;
        } else {
            tmdbUrl =
                `https://api.themoviedb.org/3/movie/popular`;
        }

        const response = await fetch(tmdbUrl, {
            headers: {
                Authorization: `Bearer ${token}`,
                accept: "application/json"
            }
        });

        const data = await response.json();

        return new Response(JSON.stringify(data), {
            status: response.status,
            headers: {
                "Content-Type": "application/json",
                "Cache-Control": "public, max-age=300"
            }
        });

    } catch (error) {

        console.error("TMDB FUNCTION ERROR:", error);

        return new Response(
            JSON.stringify({
                error: "Unable to fetch movies from TMDB",
                message: error.message
            }),
            {
                status: 500,
                headers: {
                    "Content-Type": "application/json"
                }
            }
        );
    }
};