import type { HistoryItem } from "../hooks/useHistory";
import { Button } from "./ui/button";
import { ScrollArea } from "./ui/scroll-area";
import { Trash2 } from "lucide-react";

type HistoryListProps = {
  history: HistoryItem[];
  onSelect: (item: HistoryItem) => void;
  onClear: () => void;
};

export function HistoryList({ history, onSelect, onClear }: HistoryListProps) {
  if (history.length === 0) {
    return null;
  }

  return (
    <div className="w-full max-w-xl mx-auto mt-8 border rounded-lg p-4 bg-gray-50 dark:bg-zinc-900">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold">History</h3>
        <Button
          variant="ghost"
          size="sm"
          onClick={onClear}
          className="text-red-500 hover:text-red-700 hover:bg-red-50"
        >
          <Trash2 className="w-4 h-4 mr-2" />
          Clear
        </Button>
      </div>
      <ScrollArea className="h-[200px] w-full rounded-md border p-2 bg-white dark:bg-black">
        <div className="flex flex-col gap-2">
          {history.map((item) => (
            <div
              key={item.id}
              className="flex justify-between items-center p-2 rounded hover:bg-gray-100 dark:hover:bg-zinc-800 cursor-pointer border-b last:border-0"
              onClick={() => onSelect(item)}
            >
              <div className="flex flex-col overflow-hidden">
                <span className="font-medium truncate">{item.fileName}</span>
                <span className="text-xs text-gray-500">
                  {new Date(item.timestamp).toLocaleString()}
                </span>
              </div>
              <Button variant="outline" size="sm">
                View
              </Button>
            </div>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}
