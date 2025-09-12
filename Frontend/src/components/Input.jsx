import React, { useState } from "react";
import { Eye, EyeClosed} from "lucide-react";



const Input = ({ type, placeholder,name ,onchange,value}) => {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
 

  
  return (
    <div className="relative flex justify-center items-center">
      <input
        type={isPasswordVisible ? "text" : type}
        className="border border-blue-100 w-full rounded-2xl focus:outline-none px-5 py-3 bg-blue-50 text-sm"
        placeholder={placeholder}
        name={name}
        value={value}
        onChange={onchange}
      />
      {type == "password" && (
        <span
          className="absolute right-6 text-gray-400 cursor-pointer "
          onClick={() => setIsPasswordVisible((prev) => !prev)}
          
        >
          {isPasswordVisible ? <Eye size={17} className="text-purple-500" /> : <EyeClosed size={17} />}
        </span>
      )}
    </div>
  );
};

export default Input;
