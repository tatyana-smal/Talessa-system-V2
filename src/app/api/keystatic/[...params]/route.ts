import { makeRouteHandler } from "@keystatic/next/route-handler";
import config from "../../../../../keystatic.config";

const handler = makeRouteHandler({ config });

// Локальний режим не має входу за паролем і віддає файли сервера будь-кому,
// тому поза розробкою API адмінки вимкнений
const closed = async () => new Response("Not Found", { status: 404 });
const dev = process.env.NODE_ENV === "development";

export const GET = dev ? handler.GET : closed;
export const POST = dev ? handler.POST : closed;
