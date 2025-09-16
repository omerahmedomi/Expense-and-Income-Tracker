import {
  GalleryHorizontal,
  GalleryThumbnails,
  Image,
  Loader,
  LoaderPinwheel,
  LucideGalleryThumbnails,
  Mountain,
  XCircle,
  XIcon,
} from "lucide-react";
Input;

import Input from "./Input";
import Picker from "emoji-picker-react";
import { useContext, useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import axiosInstance from "../utils/axiosInstance";
import { API_PATHS } from "../utils/apiPaths";
import { UserContext } from "../context/UserContext";

const AddModal = ({ isOpen, close, type,loadData }) => {
  const [isEmojiOpen, setIsEmojiOpen] = useState(false);
  const [emoji, setEmoji] = useState(null);
  const [Info, setInfo] = useState({
    source: null,
    amount: null,
    date: null,
    category: null,
  });
  const [loading,setLoading] = useState(false)

  const { user } = useContext(UserContext);

  const handleChange = (event) => {
    console.log(Info);
    setInfo((prev) => ({
      ...prev,
      [event.target.name]: event.target.value,
    }));
  };

  async function addIncome() {
    if (type == "Income" && !Info.source) {
      toast.error("Source is required");
      return;
    }
    if (type == "Expense" && !Info.category) {
      toast.error("Category is required");
      return;
    }
    if (!Info.amount) {
      toast.error("Amount is required");
      return;
    }
    if (!Info.date) {
      toast.error("Date is required");
      return;
    }

    try {
      setLoading(true)
      const result = await axiosInstance.post(type == 'Income' ?  API_PATHS.INCOME.ADD_INCOME : API_PATHS.EXPENSE.ADD_EXPENSE, {
        data: { ...Info, emoji, user },
      });
      close();
      console.log(result);
      loadData()
      toast.success(`${type} added successfully`);
    } catch (error) {
      console.log(error);
    }finally{
      setLoading(false)
      setInfo(null)
    }
    
  }
  return (
    <>
      <Toaster />
      {isOpen && (
        <div className="fixed inset-0 w-full  py-8 overflow-y-scroll bg-black/20 flex flex-col  items-center  ">
          <div className="w-9/10 sm:max-w-160 bg-white  flex flex-col space-y-4 rounded-md ">
            <div className="flex justify-between items-center border-b p-5 border-blue-100  ">
              <p className="text-lg font-semibold">Add {type}</p>

              <XCircle
                className="text-gray-500 cursor-pointer rounded-full p-2 hover:bg-gray-100 transition"
                onClick={() => {
                  close();
                  setEmoji(null);
                  setInfo(null);
                }}
                size={40}
              />
            </div>
            <div className="flex flex-col p-4  space-y-4">
              <div className="picker flex flex-wrap gap-x-4 items-start">
                <span className="size-12 flex justify-center items-center rounded-md bg-purple-100 text-4xl">
                  {emoji || <Image className="text-purple-700" />}
                </span>
                <button
                  className="border px-2 py-1 border-blue-100 rounded-md text-purple-700 hover:bg-purple-100 cursor-pointer transition "
                  onClick={() => setIsEmojiOpen(true)}
                >
                  {emoji ? "Change Icon" : "Select Icon"}
                </button>
                <div className="relative  ">
                  {isEmojiOpen && (
                    <div className=" ">
                      <Picker
                        onEmojiClick={(emojiObject) =>
                          setEmoji(emojiObject.emoji)
                        }
                       
                      />
                      <XCircle
                        className="absolute -top-2.5 -right-2.5 z-40 bg-white text-gray-400 hover:text-gray-500 cursor-pointer transition"
                        onClick={() => setIsEmojiOpen(false)}
                      />
                    </div>
                  )}
                </div>
              </div>
              <div className="income source flex flex-col gap-y-4">
                <p className="text-sm">
                  {type} {type == "Income" ? "Source" : "Category"}
                </p>
                <Input
                  type="text"
                  placeholder={`${type} ${
                    type == "Income" ? "Source" : "Category"
                  } (e.g. ${type == "Income" ? "Salary" : "Food"})`}
                  value={
                    type == "Income" ? Info?.source : Info?.category
                  }
                  name={type == "Income" ? "source" : "category"}
                  onchange={handleChange}
                />
              </div>
              <div className="income source flex flex-col gap-y-4">
                <p className="text-sm">Amount</p>
                <Input
                  type="number"
                  placeholder="Amount (e.g. 5000)"
                  name="amount"
                  onchange={handleChange}
                  value={Info?.amount}
                />
              </div>
              <div className="income source flex flex-col gap-y-4">
                <p className="text-sm">Date</p>
                <Input
                  type="date"
                  placeholder=""
                  onchange={handleChange}
                  name="date"
                  value={Info?.date}
                />
              </div>
              <button
                className="px-4 py-2 rounded-md bg-purple-600 text-white self-end text-xs font-semibold w-28  flex justify-center"
                onClick={() => addIncome()}
              >
                {loading ? <Loader size={14}/>: `Add ${type}`}
                
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AddModal;
