import { useState } from "react";

const buttons = ["theme1", "theme2", "theme3"];
function App() {
  const [inputValue, setInputValue] = useState("");
  const [activeThemeBtn, setActiveThemeBtn] = useState(2);
  const [theme, setTheme] = useState(2);

  function handleThemeToggle(id: number) {
    setActiveThemeBtn((prev) => (prev !== id ? id : prev));
    setTheme((prev) => (prev !== id ? id : prev));
  }

  return (
    <div
      className={`${
        theme === 0
          ? "bg-theme-1-main-bg"
          : theme === 1
          ? "bg-theme-2-main-bg"
          : "bg-theme-3-main-bg"
      } gap-5 min-h-screen transition-all duration-200 ease-in-out px-10 sm:px-20 sm:py-10 md:px-32 lg:px-[300px] xl:px-[400px] flex items-center justify-center flex-col`}
    >
      <div className="top flex justify-between w-full pt-0">
        <h1
          className={`font-bold ${
            theme === 0
              ? "text-white"
              : theme === 1
              ? "text-theme-2-gray900"
              : "text-theme-3-yellow"
          } `}
        >
          calc
        </h1>

        <div className="flex items-center gap-10">
          <h2
            className={`text-[14px] ${
              theme === 0
                ? "text-white"
                : theme === 1
                ? "text-theme-2-gray900"
                : "text-theme-3-yellow"
            } font-medium`}
          >
            THEME
          </h2>
          <div className="flex flex-col">
            <div className="flex items-center justify-between px-3">
              {["1", "2", "3"].map((num, index) => (
                <span
                  onClick={() => {
                    handleThemeToggle(index);
                  }}
                  className={`${
                    theme === 0
                      ? "text-white"
                      : theme === 1
                      ? "text-theme-2-gray900"
                      : "text-theme-3-yellow"
                  } text-[16px] cursor-pointer`}
                  key={index}
                >
                  {num}
                </span>
              ))}
            </div>
            <div
              className={`${
                theme === 0
                  ? "bg-theme-1-keypads-bg"
                  : theme === 1
                  ? "bg-theme-2-keytoggleBackground"
                  : "bg-theme-3-keytoggleBackground"
              } px-2 w-[80px] gap-1 justify-between rounded-full h-7 flex items-center`}
            >
              {buttons.map((btton, index) => (
                <button
                  onClick={() => {
                    handleThemeToggle(index);
                    console.log(btton);
                  }}
                  className={`${
                    activeThemeBtn === index && theme === 0
                      ? "bg-theme-1-keytoggle"
                      : activeThemeBtn === index && theme === 1
                      ? "bg-theme-2-keytoggle"
                      : activeThemeBtn === index && theme === 2
                      ? "bg-theme-3-keytoggle"
                      : ""
                  } cursor-pointer h-4 w-4 rounded-full transition-all duration-300 ease-in-out`}
                  key={index}
                ></button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div
        className={`${
          theme === 0
            ? "bg-theme-1-screen-bg"
            : theme === 1
            ? "bg-theme-2-screen-bg"
            : "bg-theme-3-keytoggleBackground"
        }  px-10 py-5 rounded-2xl w-full`}
      >
        <input
          onChange={(e) => {
            setInputValue(
              e.currentTarget.value.replace(/\B(?=(\d{3})+(?!\d))/g, ",")
            );
          }}
          readOnly
          value={inputValue}
          className={`outline-none w-full text-right ${
            theme === 0
              ? "text-white"
              : theme === 1
              ? "text-theme-2-gray900"
              : "text-theme-3-yellow"
          } font-bold text-[40px]`}
          type="text"
        />
      </div>

      <div
        className={`buttons w-full rounded-2xl py-5 px-5 gap-5 ${
          theme === 0
            ? "bg-theme-1-keypads-bg"
            : theme === 1
            ? "bg-theme-2-keytoggleBackground"
            : "bg-theme-3-keytoggleBackground"
        } grid grid-cols-4`}
      >
        <button
          value="7"
          onKeyDown={(e) => {
            if (e.key === "7") {
              const valuee = e.key;
              setInputValue((prev) => prev + valuee);
            }
          }}
          onClick={(e) => {
            const valuee = e.currentTarget.value;
            setInputValue((prev) => prev + valuee);
          }}
          className={`${
            theme === 0
              ? "bg-theme-1-key-bg text-theme-1-keytext-1 shadow-theme-1-keyshadow hover:bg-white"
              : theme === 1
              ? "bg-theme-1-key-bg text-theme-1-keytext-1 shadow-grayOrange-450 hover:bg-white"
              : "bg-purplue850 text-theme-3-yellow shadow-purplue400 hover:bg-purple-500/50"
          } font-bold shadow-[0px_3px_0px] cursor-pointer rounded-lg h-14  flex items-center justify-center transition-all duration-200 ease-in-out`}
        >
          7
        </button>
        <button
          value="8"
          onClick={(e) => {
            const valuee = e.currentTarget.value;
            setInputValue((prev) => prev + valuee);
          }}
          className={`${
            theme === 0
              ? "bg-theme-1-key-bg text-theme-1-keytext-1 shadow-theme-1-keyshadow hover:bg-white"
              : theme === 1
              ? "bg-theme-1-key-bg text-theme-1-keytext-1 shadow-grayOrange-450 hover:bg-white"
              : "bg-purplue850 text-theme-3-yellow shadow-purplue400 hover:bg-purple-500/50"
          } font-bold shadow-[0px_3px_0px] cursor-pointer rounded-lg h-14  flex items-center justify-center transition-all duration-200 ease-in-out`}
        >
          8
        </button>
        <button
          value="9"
          onClick={(e) => {
            const valuee = e.currentTarget.value;
            setInputValue((prev) => prev + valuee);
          }}
          className={`${
            theme === 0
              ? "bg-theme-1-key-bg text-theme-1-keytext-1 shadow-theme-1-keyshadow hover:bg-white"
              : theme === 1
              ? "bg-theme-1-key-bg text-theme-1-keytext-1 shadow-grayOrange-450 hover:bg-white"
              : "bg-purplue850 text-theme-3-yellow shadow-purplue400 hover:bg-purple-500/50"
          } font-bold shadow-[0px_3px_0px] cursor-pointer rounded-lg h-14  flex items-center justify-center transition-all duration-200 ease-in-out`}
        >
          9
        </button>
        <button
          onClick={() => {
            setInputValue((prev) => prev.slice(0, -1));
          }}
          className={`${
            theme === 0
              ? "bg-theme-1-keydel-bg hover:bg-gray-400 shadow-theme-1-keyshadow text-theme-1-keytext-2"
              : theme === 1
              ? "bg-blue500 shadow-blue600 text-white"
              : "bg-purplue800 shadow-purplue400 text-white"
          }   transition-all ease-in-out  font-medium shadow-[0px_3px_0px] rounded-lg h-14  cursor-pointer  text-2xl `}
        >
          DEL
        </button>
        <button
          value="4"
          onClick={(e) => {
            const valuee = e.currentTarget.value;
            setInputValue((prev) => prev + valuee);
          }}
          className={`${
            theme === 0
              ? "bg-theme-1-key-bg text-theme-1-keytext-1 shadow-theme-1-keyshadow hover:bg-white"
              : theme === 1
              ? "bg-theme-1-key-bg text-theme-1-keytext-1 shadow-grayOrange-450 hover:bg-white"
              : "bg-purplue850 text-theme-3-yellow shadow-purplue400 hover:bg-purple-500/50"
          } font-bold shadow-[0px_3px_0px] cursor-pointer rounded-lg h-14  flex items-center justify-center transition-all duration-200 ease-in-out`}
        >
          4
        </button>
        <button
          value="5"
          onClick={(e) => {
            const valuee = e.currentTarget.value;
            setInputValue((prev) => prev + valuee);
          }}
          className={`${
            theme === 0
              ? "bg-theme-1-key-bg text-theme-1-keytext-1 shadow-theme-1-keyshadow hover:bg-white"
              : theme === 1
              ? "bg-theme-1-key-bg text-theme-1-keytext-1 shadow-grayOrange-450 hover:bg-white"
              : "bg-purplue850 text-theme-3-yellow shadow-purplue400 hover:bg-purple-500/50"
          } font-bold shadow-[0px_3px_0px] cursor-pointer rounded-lg h-14  flex items-center justify-center transition-all duration-200 ease-in-out`}
        >
          5
        </button>
        <button
          value="6"
          onClick={(e) => {
            const valuee = e.currentTarget.value;
            setInputValue((prev) => prev + valuee);
          }}
          className={`${
            theme === 0
              ? "bg-theme-1-key-bg text-theme-1-keytext-1 shadow-theme-1-keyshadow hover:bg-white"
              : theme === 1
              ? "bg-theme-1-key-bg text-theme-1-keytext-1 shadow-grayOrange-450 hover:bg-white"
              : "bg-purplue850 text-theme-3-yellow shadow-purplue400 hover:bg-purple-500/50"
          } font-bold shadow-[0px_3px_0px] cursor-pointer rounded-lg h-14  flex items-center justify-center transition-all duration-200 ease-in-out`}
        >
          6
        </button>
        <button
          value="+"
          onClick={(e) => {
            const valuee = e.currentTarget.value;
            setInputValue((prev) => prev + valuee);
          }}
          className={`${
            theme === 0
              ? "bg-theme-1-key-bg text-theme-1-keytext-1 shadow-theme-1-keyshadow hover:bg-white"
              : theme === 1
              ? "bg-theme-1-key-bg text-theme-1-keytext-1 shadow-grayOrange-450 hover:bg-white"
              : "bg-purplue850 text-theme-3-yellow shadow-purplue400 hover:bg-purple-500/50"
          } font-bold shadow-[0px_3px_0px] cursor-pointer rounded-lg h-14  flex items-center justify-center transition-all duration-200 ease-in-out`}
        >
          +
        </button>
        <button
          value="1"
          onClick={(e) => {
            const valuee = e.currentTarget.value;
            setInputValue((prev) => prev + valuee);
          }}
          className={`${
            theme === 0
              ? "bg-theme-1-key-bg text-theme-1-keytext-1 shadow-theme-1-keyshadow hover:bg-white"
              : theme === 1
              ? "bg-theme-1-key-bg text-theme-1-keytext-1 shadow-grayOrange-450 hover:bg-white"
              : "bg-purplue850 text-theme-3-yellow shadow-purplue400 hover:bg-purple-500/50"
          } font-bold shadow-[0px_3px_0px] cursor-pointer rounded-lg h-14  flex items-center justify-center transition-all duration-200 ease-in-out`}
        >
          1
        </button>
        <button
          value="2"
          onClick={(e) => {
            const valuee = e.currentTarget.value;
            setInputValue((prev) => prev + valuee);
          }}
          className={`${
            theme === 0
              ? "bg-theme-1-key-bg text-theme-1-keytext-1 shadow-theme-1-keyshadow hover:bg-white"
              : theme === 1
              ? "bg-theme-1-key-bg text-theme-1-keytext-1 shadow-grayOrange-450 hover:bg-white"
              : "bg-purplue850 text-theme-3-yellow shadow-purplue400 hover:bg-purple-500/50"
          } font-bold shadow-[0px_3px_0px] cursor-pointer rounded-lg h-14  flex items-center justify-center transition-all duration-200 ease-in-out`}
        >
          2
        </button>
        <button
          value="3"
          onClick={(e) => {
            const valuee = e.currentTarget.value;
            setInputValue((prev) => prev + valuee);
          }}
          className={`${
            theme === 0
              ? "bg-theme-1-key-bg text-theme-1-keytext-1 shadow-theme-1-keyshadow hover:bg-white"
              : theme === 1
              ? "bg-theme-1-key-bg text-theme-1-keytext-1 shadow-grayOrange-450 hover:bg-white"
              : "bg-purplue850 text-theme-3-yellow shadow-purplue400 hover:bg-purple-500/50"
          } font-bold shadow-[0px_3px_0px] cursor-pointer rounded-lg h-14  flex items-center justify-center transition-all duration-200 ease-in-out`}
        >
          3
        </button>
        <button
          value="-"
          onClick={(e) => {
            const valuee = e.currentTarget.value;
            setInputValue((prev) => prev + valuee);
          }}
          className={`${
            theme === 0
              ? "bg-theme-1-key-bg text-theme-1-keytext-1 shadow-theme-1-keyshadow hover:bg-white"
              : theme === 1
              ? "bg-theme-1-key-bg text-theme-1-keytext-1 shadow-grayOrange-450 hover:bg-white"
              : "bg-purplue850 text-theme-3-yellow shadow-purplue400 hover:bg-purple-500/50"
          } font-bold shadow-[0px_3px_0px] cursor-pointer rounded-lg h-14  flex items-center justify-center transition-all duration-200 ease-in-out`}
        >
          -
        </button>
        <button
          value="."
          onClick={(e) => {
            const valuee = e.currentTarget.value;
            setInputValue((prev) => prev + valuee);
          }}
          className={`${
            theme === 0
              ? "bg-theme-1-key-bg text-theme-1-keytext-1 shadow-theme-1-keyshadow hover:bg-white"
              : theme === 1
              ? "bg-theme-1-key-bg text-theme-1-keytext-1 shadow-grayOrange-450 hover:bg-white"
              : "bg-purplue850 text-theme-3-yellow shadow-purplue400 hover:bg-purple-500/50"
          } font-bold shadow-[0px_3px_0px] cursor-pointer rounded-lg h-14  flex items-center justify-center transition-all duration-200 ease-in-out`}
        >
          .
        </button>
        <button
          value="0"
          onClick={(e) => {
            const valuee = e.currentTarget.value;
            setInputValue((prev) => prev + valuee);
          }}
          className={`${
            theme === 0
              ? "bg-theme-1-key-bg text-theme-1-keytext-1 shadow-theme-1-keyshadow hover:bg-white"
              : theme === 1
              ? "bg-theme-1-key-bg text-theme-1-keytext-1 shadow-grayOrange-450 hover:bg-white"
              : "bg-purplue850 text-theme-3-yellow shadow-purplue400 hover:bg-purple-500/50"
          } font-bold shadow-[0px_3px_0px] cursor-pointer rounded-lg h-14  flex items-center justify-center transition-all duration-200 ease-in-out`}
        >
          0
        </button>
        <button
          value="/"
          onClick={(e) => {
            const valuee = e.currentTarget.value;
            setInputValue((prev) => prev + valuee);
          }}
          className={`${
            theme === 0
              ? "bg-theme-1-key-bg text-theme-1-keytext-1 shadow-theme-1-keyshadow hover:bg-white"
              : theme === 1
              ? "bg-theme-1-key-bg text-theme-1-keytext-1 shadow-grayOrange-450 hover:bg-white"
              : "bg-purplue850 text-theme-3-yellow shadow-purplue400 hover:bg-purple-500/50"
          } font-bold shadow-[0px_3px_0px] cursor-pointer rounded-lg h-14  flex items-center justify-center transition-all duration-200 ease-in-out`}
        >
          /
        </button>
        <button
          value="*"
          onClick={(e) => {
            const valuee = e.currentTarget.value;
            setInputValue((prev) => prev + valuee);
          }}
          className={`${
            theme === 0
              ? "bg-theme-1-key-bg text-theme-1-keytext-1 shadow-theme-1-keyshadow hover:bg-white"
              : theme === 1
              ? "bg-theme-1-key-bg text-theme-1-keytext-1 shadow-grayOrange-450 hover:bg-white"
              : "bg-purplue850 text-theme-3-yellow shadow-purplue400 hover:bg-purple-500/50"
          } font-bold shadow-[0px_3px_0px] cursor-pointer rounded-lg h-14  flex items-center justify-center transition-all duration-200 ease-in-out`}
        >
          x
        </button>
        <button
          onClick={() => setInputValue("")}
          className={`${
            theme === 0
              ? "bg-theme-1-keydel-bg hover:bg-gray-400 shadow-theme-1-keyshadow text-theme-1-keytext-2"
              : theme === 1
              ? "bg-blue500 shadow-blue600 text-white"
              : "bg-purplue800 shadow-purplue400 text-white"
          } shadow-[0px_3px_0px] transition-all ease-in-out cursor-pointer col-span-2 font-medium rounded-lg h-14 text-2xl `}
        >
          RESET
        </button>
        <button
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              setInputValue((prev) => eval(prev));
            }
          }}
          onClick={() => {
            if (inputValue.trim() === "") {
              return;
            }
            setInputValue((prev) =>
              String(eval(prev)).replace(/\B(?=(\d{3})+(?!\d))/g, ",")
            );
          }}
          className={`${
            theme === 0
              ? "bg-theme-1-keytoggle hover:bg-theme-1-keytoggle/80 shadow-red800 text-theme-1-keytext-2"
              : theme === 1
              ? "bg-theme-2-keytoggle shadow-orange800 text-white"
              : "bg-theme-3-keytoggle shadow-cyan400 text-blue950"
          }   shadow-[0px_3px_0px] transition-all ease-in-out  cursor-pointer col-span-2 font-medium rounded-lg h-14 `}
        >
          =
        </button>
      </div>
    </div>
  );
}

export default App;
