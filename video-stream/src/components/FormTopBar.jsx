import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
function FormTopBar() {
    const navigate = useNavigate();
     const handleBack = () => {
        navigate(-1)
     }
  return (
    <div className="sticky top-0 z-10 flex items-center border-b border-white/10 bg-[#101022] p-4">
      <button className="text-zinc-900 dark:text-white hover:cursor-pointer" onClick={handleBack}>
        <ArrowLeft />
      </button>
      <h2 className="flex-1 text-center text-lg font-bold text-zinc-900 dark:text-white -ml-8">
        Upload Video
      </h2>
    </div>
  );
}
export default FormTopBar;