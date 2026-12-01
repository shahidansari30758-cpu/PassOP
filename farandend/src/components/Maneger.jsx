import { useRef, useEffect, useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import { v4 as uuidv4 } from "uuid";
import openEye from "../assets/opneeye.svg";
import closeEye from "../assets/closeeye.svg";
import copyIcon from "../assets/copy.webp";
import editIcon from "../assets/Edit.webp";
import deleteIcon from "../assets/trusbin.webp";

function Maneger() {
  const API_URL = import.meta.env.VITE_API_URL || "https://passop-1-x6j1.onrender.com";
  const site = useRef(null);
  const username = useRef(null);
  const [relode, setrelod] = useState(true);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [save, letsave] = useState({
    id: uuidv4(),
    site: "",
    username: "",
    password: "",
  });
  const [isEdit, setIsEdit] = useState(false);
  const [editId, setEditId] = useState(null);
  const [passwordArray, setPasswordArray] = useState([]);

  useEffect(() => {
    async function getData() {
      try {
        const response = await fetch(`${API_URL}/items`);
        if (!response.ok) {
          throw new Error(`Could not load passwords (${response.status})`);
        }
        const data = await response.json();
        setPasswordArray(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Error fetching data:", error);
        setPasswordArray([]);
        toast.error("Could not load passwords. Please check the server.");
      }
    }

    getData();
  }, [relode]);

  const showpassword = () => {
    setIsPasswordVisible((visible) => !visible);
  };
  const handleChange = (e) => {
    letsave({
      ...save,
      [e.target.name]: e.target.value,
    });
  };

  const savefuntion = async () => {
    if (
      save.site.trim() === "" ||
      save.username.trim() === "" ||
      save.password.trim() === ""
    ) {
      toast.error("Erorr : Please Enter all value", {
        position: "top-center",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
      });
    } else {
      console.log("Saved Data:", save);
      try {
        const url = isEdit
          ? `${API_URL}/items/${editId}`
          : `${API_URL}/items`;

        const response = await fetch(url, {
          method: isEdit ? "PUT" : "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(save),
        });

        if (!response.ok) {
          throw new Error("Something went wrong");
        }

        const result = await response.json();

        console.log("Success:", result);

        setrelod((prev) => !prev);

        // Reset form
        letsave({
          site: "",
          username: "",
          password: "",
        });

        setIsEdit(false);
        setEditId(null);
      } catch (error) {
        console.error("Error:", error);
      }
      setPasswordArray([...passwordArray, save]);
    }
  };

  const handleDelete = async (id) => {
    const response = await fetch(`${API_URL}/items/${id}`, {
      method: "DELETE",
    });

    const result = await response.json();
    console.log("Delete result:", result);
    console.log("id:", id);
    if (relode === true) {
      setrelod(false);
    } else {
      setrelod(true);
    }
  };
  const handleisEdit = (id) => {
    const itemToisEdit = passwordArray.find((item) => item._id === id);
    if (!itemToisEdit) return;

    letsave({
      site: itemToisEdit.site,
      username: itemToisEdit.username,
      password: itemToisEdit.password,
    });
    setIsEdit(true);
    setEditId(id);
    console.log(itemToisEdit);
  };

  function copytost() {
    toast("text copy", {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "dark",
    });
  }

  return (
    <div className="container  mx-auto mb-14 w-full min-h-[70vh]  px-4 justify-center items-center">
      <ToastContainer />
      <input
        type="text"
        name="site"
        ref={site}
        value={save.site}
        onChange={handleChange}
        className="w-full p-2 border mt-28 border-gray-600 rounded-full px-7 text-gray-600 focus:outline-gray-500 "
        placeholder="Enter Websait URl"
      />
      <div className=" md:flex sm:flex gap-5 my-5">
        <input
          type="text"
          name="username"
          ref={username}
          value={save.username}
          onChange={handleChange}
          className="w-full p-2 border mb-5 border-gray-600 rounded-full px-7 text-gray-600 focus:outline-gray-500"
          placeholder="Enter Username"
        />
        <div className="w-full relative">
          <input
            type={isPasswordVisible ? "text" : "password"}
            name="password"
            value={save.password}
            onChange={handleChange}
            className="w-full p-2 border border-gray-600 rounded-full px-7 text-gray-600 focus:outline-gray-500"
            placeholder="Enter Password"
          />
          <img
            onClick={() => {
              showpassword();
            }}
            src={isPasswordVisible ? closeEye : openEye}
            className="absolute top-1.5 cursor-pointer right-2 w-7"
            alt={isPasswordVisible ? "Hide password" : "Show password"}
          />
        </div>
      </div>
      <div className="w-full flex justify-around">
        <style>{`
                .button-wrapper::before {
                    animation: spin-gradient 4s linear infinite;
                }
            
                @keyframes spin-gradient {
                    from {
                        transform: rotate(0deg);
                    }
            
                    to {
                        transform: rotate(360deg);
                    }
                }
            `}</style>
        <div className="relative inline-block p-0.5 rounded-full overflow-hidden hover:scale-105 transition duration-300 active:scale-100 before:content-[''] before:absolute before:inset-0 before:bg-[conic-gradient(from_0deg,_#00F5FF,_#00F5FF30,_#00F5FF)] button-wrapper">
          <button
            onClick={() => {
              savefuntion();
            }}
            className="relative z-10 bg-gray-600 text-white rounded-full px-3 py-1 sm:px-4 sm:py-2 md:px-8 md:py-3 font-medium text-xl"
          >
            {isEdit ? "Update Password" : "Save Password"}
          </button>
        </div>{" "}
      </div>
      {/* {tabledata} */}
      {passwordArray.length === 0 ? (
        <p className="text-gray-500 my-5">No passwords to show</p>
      ) : (
        <div className="relative my-5 rounded-2xl overflow-x-auto bg-neutral-primary-soft shadow-xs border border-default scrollbar-gutter-auto scrollbar-thumb-gray-400 scrollbar-track scrollbar-thumb-rounded-full">
          <table className="w-full text-sm text-left rtl:text-right text-body">
            <thead className="text-sm text-body bg-neutral-secondary-soft border-b border-default">
              <tr>
                <th scope="col" className="px-6 py-3 bg-gray-200 font-medium">
                  Website Url
                </th>
                <th scope="col" className="px-6 py-3 bg-gray-200 font-medium">
                  Username
                </th>
                <th scope="col" className="px-6 py-3 bg-gray-200 font-medium">
                  Password
                </th>
                <th
                  scope="col"
                  className="px-6 py-3 flex justify-center bg-gray-200 font-medium"
                >
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {passwordArray.map((item, index) => (
                <tr
                  key={index}
                  className="bg-neutral-primary border-b border-default"
                >
                  <td className="px-6 py-4 font-medium text-heading whitespace-nowrap">
                    <a
                      href={item.site}
                      target="_blank"
                      rel="noreferrer"
                      className="hover:underline"
                    >
                      {item.site}
                    </a>
                  </td>
                  <td className="px-6 flex gap-3 items-center justify-center py-4">
                    {item.username}{" "}
                    <img
                      onClick={() => {
                        navigator.clipboard.writeText(item.username);
                        copytost();
                      }}
                      className="w-5 cursor-pointer"
                      src={copyIcon}
                      alt="Copy username"
                    />
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-3">
                    <h2 className="text-l">{"*".repeat(item.password.length)}</h2>
                    <img
                      onClick={() => {
                        navigator.clipboard.writeText(item.password);
                        copytost();
                      }}
                      className="w-5 cursor-pointer"
                      src={copyIcon}
                      alt="Copy password"
                    /></div>
                  </td>
                  <td className="px-6 flex gap-2 justify-center py-4">
                    <button
                      onClick={() => {
                        handleisEdit(item._id);
                      }}
                    >
                      <img className="w-6 cursor-pointer" src={editIcon} alt="Edit password" />
                    </button>
                    <button
                      onClick={() => {
                        handleDelete(item._id);
                      }}
                    >
                      <img
                        className="w-6 cursor-pointer"
                        src={deleteIcon}
                        alt="Delete password"
                      />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default Maneger;
