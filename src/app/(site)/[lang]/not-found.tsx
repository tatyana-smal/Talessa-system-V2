import { NotFoundView } from "@/sections/notFound/NotFoundView";

/** 404 для всіх адрес із префіксом мови (сюди веде `[...rest]` і виклики `notFound()`). */
export default function NotFound() {
  return <NotFoundView />;
}
