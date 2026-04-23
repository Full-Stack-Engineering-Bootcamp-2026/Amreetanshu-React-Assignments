import DataTable from "@/components/DataTable";
import { Star } from "lucide-react";

const Tables = () => {
return (
<div className="space-y-6">


<h1 className="text-2xl font-semibold">Tables</h1>

<div className="mb-8 flex items-center justify-between rounded-lg bg-gradient-to-r from-purple-600 to-purple-500 p-4">
        <div className="flex items-center gap-2">
          <Star className="h-5 w-5" />
          <span>Star this project on GitHub</span>
        </div>
        <span className="text-sm">View more </span>
      </div>


<div className="border rounded-lg p-4 bg-background">
<DataTable />
</div>

</div>
);
};

export default Tables;