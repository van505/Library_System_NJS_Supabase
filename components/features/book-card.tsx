import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

type BookCardProps = {
  title: string;
  author: string;
  isbn?: string;
  genre?: string;
  rating?: number;
  availableCopies?: number;
  shelfLocation?: string;
};

export function BookCard({
  title,
  author,
  isbn,
  genre,
  rating = 0,
  availableCopies,
  shelfLocation,
}: BookCardProps) {
  const stars = Array.from({ length: 5 }).map((_, index) => (
    <span
      key={index}
      className={index < rating ? "text-amber-500" : "text-slate-300"}
    >
      ★
    </span>
  ));

  return (
    <Card>
      <div className="flex gap-4">
        <div className="flex h-24 w-16 items-center justify-center rounded-md bg-slate-100 text-xs text-slate-500">
          Cover
        </div>
        <div className="flex flex-1 flex-col justify-between gap-2">
          <div className="space-y-1">
            <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
            <p className="text-xs text-slate-600">by {author}</p>
            <div className="flex flex-wrap items-center gap-2 text-xs">
              {genre ? (
                <span className="rounded-full bg-blue-50 px-2 py-0.5 text-blue-700">
                  {genre}
                </span>
              ) : null}
              {isbn ? (
                <span className="text-slate-500">ISBN: {isbn}</span>
              ) : null}
            </div>
          </div>
          <div className="flex items-center justify-between text-xs">
            <div className="space-y-1">
              <div className="flex items-center gap-1">{stars}</div>
              <p className="text-slate-500">
                {typeof availableCopies === "number"
                  ? `${availableCopies} copies available`
                  : "Availability pending"}
              </p>
              {shelfLocation ? (
                <p className="text-slate-500">Shelf: {shelfLocation}</p>
              ) : null}
            </div>
            <div className="flex flex-col gap-2">
              <Button variant="ghost" className="px-3 py-1 text-xs">
                View Details
              </Button>
              <Button className="px-3 py-1 text-xs">Reserve Book</Button>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}

