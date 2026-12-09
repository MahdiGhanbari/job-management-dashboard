import ComingSoon from "@/components/common/ComingSoon";
import { buttonVariants } from "@/components/ui/button";
import Link from "next/link";
import { FaPlus } from "react-icons/fa";

export default function Candidates() {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-bold text-3xl">Candidaties</h3>

        <Link href="/candidates/new" className={buttonVariants({ size: 'lg' })}>
          <FaPlus size="12" data-icon="inline-end" />
          <span>Add Candidate</span>
        </Link>
      </div>

    </div>
  )
}