import { Loader2 } from "lucide-react";
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import JsonTable from "./components/JsonTable";
import { Button } from "./components/ui/button";
import { FileUpload } from "./components/FileUpload";
import { useHistory } from "./hooks/useHistory";
import { HistoryList } from "./components/HistoryList";

function App() {
  const [file, setFile] = useState<File | null>(null);
  const [result, setResult] = useState<
    | null
    | { success: false; message: string }
    | { success: true; response: Record<string, unknown> }
  >(null);

  const { history, addToHistory, clearHistory } = useHistory();

  const { mutate, isPending } = useMutation({
    mutationFn: async (file: File) => {
      const formData = new FormData();
      formData.set("file", file);
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/invoice/upload`,
        {
          method: "POST",
          body: formData,
        },
      );
      if (!response.ok) throw new Error("Something went wrong!");
      return response.json();
    },
    onSuccess: (
      data: { claudeResponse?: Record<string, unknown> },
      variables,
    ) => {
      if (typeof data?.claudeResponse === "object" && data?.claudeResponse) {
        const responseData = data?.claudeResponse as Record<string, unknown>;
        setResult({ success: true, response: responseData });
        addToHistory({
          fileName: variables.name,
          data: responseData,
        });
      }
    },
    onError: () => {
      setResult({ success: false, message: "Something went wrong!" });
    },
  });

  const onSubmit = () => {
    if (!file) return;
    mutate(file);
  };

  return (
    <div className="p-4 md:p-8">
      <div className="mx-auto flex gap-6 items-center flex-col max-w-xl">
        <h4 className="text-xl font-bold text-purple-500">Invoice Reader</h4>

        <div className="w-full">
          <FileUpload
            onFileSelect={setFile}
            selectedFile={file}
            disabled={isPending}
          />
        </div>

        <Button
          className="bg-[#4931a8] w-full max-w-sm"
          disabled={!file || isPending}
          onClick={onSubmit}
        >
          {!isPending ? (
            "Process Invoice"
          ) : (
            <Loader2 className="animate-spin mr-2" />
          )}
          {isPending && "Processing..."}
        </Button>
      </div>

      <div className="flex justify-center w-full max-w-3xl mx-auto my-8">
        <HistoryList
          history={history}
          onSelect={(item) => setResult({ success: true, response: item.data })}
          onClear={clearHistory}
        />
      </div>

      <div className="flex justify-center w-full max-w-3xl mx-auto">
        {!!(result && result.success) && (
          <JsonTable
            data={result.response as { [key: string]: string | number }}
          ></JsonTable>
        )}
      </div>
    </div>
  );
}

export default App;
