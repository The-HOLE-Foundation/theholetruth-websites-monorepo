import { useState, useRef, useEffect } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

interface Message {
  id: string;
  sender: "user" | "assistant";
  content: string;
  timestamp: string;
  type?: "text" | "file";
}

export default function FOIAGenerator() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      sender: "user",
      content: "Hey Bill, nice to meed you!",
      timestamp: "5h ago",
    },
    {
      id: "2",
      sender: "assistant",
      content: "Nice to meet you too, How can I help you?",
      timestamp: "2min ago",
    },
    {
      id: "3",
      sender: "user",
      content:
        "I am interested to know more about your prices and services you offer",
      timestamp: "1min ago",
    },
    {
      id: "4",
      sender: "assistant",
      content:
        "sure, please check bellow link to see details price\nhttps://ayroui.com/pricing",
      timestamp: "Just now!",
    },
    {
      id: "5",
      sender: "user",
      content:
        "I am interested to know more about your prices and services you offer",
      timestamp: "1min ago",
    },
    {
      id: "6",
      sender: "assistant",
      content:
        "sure, please check bellow link to see details price\nhttps://ayroui.com/pricing",
      timestamp: "Just now!",
    },
    {
      id: "7",
      sender: "assistant",
      content:
        "sure, please check bellow link to see details price\nhttps://ayroui.com/pricing",
      timestamp: "Just now!",
    },
    {
      id: "8",
      sender: "user",
      content:
        "I am interested to know more about your prices and services you offer",
      timestamp: "1min ago",
    },
    {
      id: "9",
      sender: "assistant",
      content:
        "sure, please check bellow link to see details price\nhttps://ayroui.com/pricing",
      timestamp: "Just now!",
    },
    {
      id: "10",
      sender: "assistant",
      content: "12/25/25-TH-FOIA-Request.pdf",
      timestamp: "2min ago",
      type: "file",
    },
  ]);

  const [inputValue, setInputValue] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      sender: "user",
      content: inputValue,
      timestamp: "Just now!",
    };

    setMessages([...messages, newMessage]);
    setInputValue("");

    setTimeout(() => {
      const assistantReply: Message = {
        id: (Date.now() + 1).toString(),
        sender: "assistant",
        content:
          "Thank you for your message. I'm processing your FOIA request...",
        timestamp: "Just now!",
      };
      setMessages((prev) => [...prev, assistantReply]);
    }, 1000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F4F2]">
      <Navigation />

      <div className="w-full bg-[#F4F4F2] py-8 lg:py-12">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8">
          <div className="max-w-[628px] mx-auto">
            <div className="bg-[#C8C5C5] rounded-lg border border-brand-stroke shadow-lg overflow-hidden">
              <div className="bg-white rounded-t-lg p-4 lg:p-6 border-b border-brand-stroke">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      <div className="w-12 h-12 rounded-full bg-brand-azure flex items-center justify-center overflow-hidden">
                        <span className="font-agency text-lg text-white font-bold">
                          RH
                        </span>
                      </div>
                      <div className="absolute bottom-0 right-0 w-3 h-3 bg-[#22AD5C] rounded-full border-2 border-white"></div>
                    </div>
                    <div>
                      <h3 className="font-medium text-brand-dark">
                        Robert Henry
                      </h3>
                      <p className="text-sm text-brand-primary-text">
                        Lase seen 5min ago
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 px-3 py-1 bg-[#C8C5C5] rounded border border-brand-stroke">
                    <div className="w-2 h-2 bg-[#22AD5C] rounded-full"></div>
                    <span className="text-sm font-medium text-brand-dark">
                      Active Now
                    </span>
                  </div>
                </div>
              </div>

              <div className="bg-[#C8C5C5] h-[600px] lg:h-[700px] overflow-y-auto p-4 lg:p-6 space-y-6">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex gap-3 ${message.sender === "assistant" ? "justify-end" : "justify-start"}`}
                  >
                    {message.sender === "user" && (
                      <div className="flex-shrink-0">
                        <div className="relative">
                          <div className="w-10 h-10 rounded-full bg-brand-azure flex items-center justify-center overflow-hidden">
                            <span className="font-agency text-sm text-white font-bold">
                              RH
                            </span>
                          </div>
                          <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-[#22AD5C] rounded-full border-2 border-[#C8C5C5]"></div>
                        </div>
                      </div>
                    )}

                    <div className="flex flex-col max-w-[310px] lg:max-w-[360px]">
                      <div
                        className={`px-5 py-3 rounded-md shadow-sm ${
                          message.sender === "user"
                            ? "bg-white"
                            : message.type === "file"
                              ? "bg-gray-100"
                              : "bg-gray-100"
                        }`}
                      >
                        <p
                          className={`font-muller text-base leading-relaxed whitespace-pre-line ${
                            message.sender === "user"
                              ? "text-brand-primary-text"
                              : message.type === "file"
                                ? "text-brand-azure underline"
                                : "text-[#23263C]"
                          }`}
                        >
                          {message.content}
                        </p>
                      </div>
                      <span
                        className={`text-sm text-brand-primary-text mt-2 ${
                          message.sender === "assistant"
                            ? "text-right"
                            : "text-left"
                        }`}
                      >
                        {message.timestamp}
                      </span>
                    </div>

                    {message.sender === "assistant" && (
                      <div className="flex-shrink-0">
                        <div className="w-10 h-10 rounded-full bg-brand-orange flex items-center justify-center overflow-hidden">
                          <svg
                            width="20"
                            height="20"
                            viewBox="0 0 20 20"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              fillRule="evenodd"
                              clipRule="evenodd"
                              d="M9.99932 4.32261L8.86476 7.3887C8.61155 8.073 8.07202 8.61252 7.38772 8.86574L4.32163 10.0003L7.38772 11.1348C8.07202 11.3881 8.61155 11.9276 8.86476 12.6119L9.99932 15.678L11.1339 12.6119C11.3871 11.9276 11.9266 11.3881 12.6109 11.1348L15.677 10.0003L12.6109 8.86574C11.9266 8.61252 11.3871 8.073 11.1339 7.3887L9.99932 4.32261ZM10.9372 2.5348C10.615 1.66418 9.38362 1.66418 9.06146 2.5348L7.45798 6.86814C7.3567 7.14186 7.14089 7.35767 6.86717 7.45896L2.53382 9.06244C1.6632 9.3846 1.66321 10.616 2.53382 10.9381L6.86717 12.5416C7.14089 12.6429 7.3567 12.8587 7.45798 13.1324L9.06146 17.4658C9.38362 18.3364 10.615 18.3364 10.9372 17.4658L12.5407 13.1324C12.6419 12.8587 12.8577 12.6429 13.1315 12.5416L17.4648 10.9381C18.3354 10.616 18.3354 9.3846 17.4648 9.06244L13.1315 7.45896C12.8577 7.35767 12.6419 7.14186 12.5407 6.86814L10.9372 2.5348Z"
                              fill="white"
                            />
                          </svg>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>

              <div className="bg-white p-4 lg:p-5 rounded-b-lg shadow-md">
                <div className="flex items-center gap-3">
                  <button
                    className="flex-shrink-0 p-2 hover:bg-gray-100 rounded transition-colors"
                    aria-label="Attach file"
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 18 18"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <g clipPath="url(#clip0_342_4253)">
                        <path
                          d="M9.225 17.5217C9.16875 17.5217 9.14062 17.5217 9.08437 17.5217C7.79062 17.5217 6.38438 16.9873 5.5125 16.1717C4.58438 15.2998 4.07812 14.1186 4.07812 12.9092V4.19045C4.07812 2.98108 4.66875 1.8842 5.70937 1.18108C6.72187 0.477951 7.9875 0.309201 9.16875 0.731076L9.225 0.759201C9.36562 0.815451 9.53437 0.843576 9.70312 0.956076C10.9969 1.63108 11.7844 2.84045 11.7844 4.21858V11.6717C11.7844 12.4311 11.5312 13.1342 11.0531 13.6967C10.9687 13.8092 10.9125 13.8655 10.8562 13.8936C10.3219 14.3717 9.70312 14.6248 9 14.6248C8.2125 14.6248 7.45313 14.2592 6.94688 13.6686C6.46875 13.1061 6.1875 12.3748 6.1875 11.6155V5.39983C6.1875 5.06233 6.46875 4.75295 6.83437 4.75295C7.2 4.75295 7.48125 5.0342 7.48125 5.39983V11.6436C7.48125 12.0936 7.65 12.5436 7.93125 12.8811C8.18438 13.1905 8.60625 13.3873 9 13.3873C9.36562 13.3873 9.675 13.2467 9.95625 12.9936C9.98438 12.9655 10.0125 12.9373 10.0687 12.8811C10.35 12.5436 10.5188 12.1217 10.5188 11.6717V4.19045C10.5188 3.29045 10.0125 2.50295 9.1125 2.05295L9.08437 2.02483C9.02812 1.9967 8.97188 1.96858 8.85938 1.94045L8.775 1.91233C7.95938 1.63108 7.11562 1.74358 6.4125 2.2217C5.70937 2.6717 5.34375 3.37483 5.34375 4.16233V12.8811C5.34375 13.7248 5.7375 14.5967 6.38438 15.2155C7.03125 15.8061 8.12813 16.228 9.1125 16.228C10.0688 16.2561 10.9688 15.8905 11.6719 15.2436C12.3469 14.5967 12.7125 13.753 12.6844 12.8811V6.10295C12.6844 5.76545 12.9656 5.45608 13.3313 5.45608C13.6969 5.45608 13.9781 5.73733 13.9781 6.10295V12.8811C14.0063 14.0905 13.5 15.2717 12.5719 16.1717C11.6438 17.0155 10.4344 17.5217 9.225 17.5217Z"
                          fill="#637381"
                        />
                      </g>
                      <defs>
                        <clipPath id="clip0_342_4253">
                          <rect width="18" height="18" fill="white" />
                        </clipPath>
                      </defs>
                    </svg>
                  </button>

                  <div className="flex-1 relative">
                    <input
                      type="text"
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      onKeyPress={handleKeyPress}
                      placeholder="Type something here..."
                      className="w-full px-4 py-3 pr-12 border border-brand-stroke rounded-md font-muller text-base text-brand-dark placeholder:text-brand-primary-text focus:outline-none focus:border-brand-azure transition-colors"
                    />
                    <button
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-1 hover:bg-gray-100 rounded transition-colors"
                      aria-label="Add emoji"
                    >
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 18 18"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <g clipPath="url(#clip0_342_4256)">
                          <path
                            d="M13.0218 9.92822H4.9781C4.78122 9.92822 4.58435 10.0126 4.47185 10.1813C4.35935 10.3501 4.3031 10.547 4.35935 10.7438C4.94997 12.8251 6.86247 14.2876 8.99997 14.2876C11.1937 14.2876 13.05 12.8813 13.6406 10.7438C13.6968 10.547 13.6687 10.3501 13.5281 10.1813C13.4156 10.0126 13.2187 9.92822 13.0218 9.92822ZM8.99997 12.9938C7.70622 12.9938 6.5531 12.2907 5.90622 11.1938H12.0937C11.475 12.2907 10.3218 12.9938 8.99997 12.9938Z"
                            fill="#F59E0B"
                          />
                          <path
                            d="M8.99998 0.225098C4.16248 0.225098 0.224976 4.1626 0.224976 9.0001C0.224976 13.8376 4.16248 17.8032 9.0281 17.8032C13.8937 17.8032 17.8312 13.8657 17.8312 9.0001C17.8312 4.13447 13.8375 0.225098 8.99998 0.225098ZM8.99998 16.5376C4.83748 16.5376 1.46248 13.1626 1.46248 9.0001C1.46248 4.8376 4.8656 1.49072 8.99998 1.49072C13.1344 1.49072 16.5375 4.86572 16.5375 9.02822C16.5375 13.1907 13.1625 16.5376 8.99998 16.5376Z"
                            fill="#F59E0B"
                          />
                          <path
                            d="M5.625 7.5376C6.24632 7.5376 6.75 7.03392 6.75 6.4126C6.75 5.79128 6.24632 5.2876 5.625 5.2876C5.00368 5.2876 4.5 5.79128 4.5 6.4126C4.5 7.03392 5.00368 7.5376 5.625 7.5376Z"
                            fill="#F59E0B"
                          />
                          <path
                            d="M12.375 7.5376C12.9963 7.5376 13.5 7.03392 13.5 6.4126C13.5 5.79128 12.9963 5.2876 12.375 5.2876C11.7537 5.2876 11.25 5.79128 11.25 6.4126C11.25 7.03392 11.7537 7.5376 12.375 7.5376Z"
                            fill="#F59E0B"
                          />
                        </g>
                        <defs>
                          <clipPath id="clip0_342_4256">
                            <rect width="18" height="18" fill="white" />
                          </clipPath>
                        </defs>
                      </svg>
                    </button>
                  </div>

                  <button
                    onClick={handleSend}
                    className="flex items-center gap-2 px-5 py-3 bg-brand-azure rounded-lg hover:bg-brand-azure/90 transition-colors"
                  >
                    <span className="font-muller text-base font-medium text-white hidden sm:inline">
                      Send
                    </span>
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 20 20"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <g clipPath="url(#clip0_342_4359)">
                        <path
                          d="M18.625 9.2814C18.5 9.06265 18.3125 8.9064 18.0937 8.7814L3.6875 0.718901C3.4375 0.593901 3.15625 0.531401 2.875 0.562651C2.59375 0.593901 2.34375 0.687651 2.125 0.875151C1.90625 1.06265 1.75 1.31265 1.6875 1.56265C1.59375 1.8439 1.625 2.12515 1.71875 2.4064L4.40625 10.0002L1.71875 17.5939C1.625 17.8751 1.625 18.1564 1.6875 18.4064C1.75 18.6876 1.90625 18.9064 2.125 19.0939C2.34375 19.2814 2.59375 19.3751 2.875 19.4064C2.90625 19.4064 2.96875 19.4064 3 19.4064C3.21875 19.4064 3.46875 19.3439 3.6875 19.2189L18.0937 11.1564C18.3125 11.0314 18.5 10.8751 18.625 10.6564C18.75 10.4376 18.8125 10.1876 18.8125 9.9689C18.8125 9.75015 18.75 9.50015 18.625 9.2814ZM3.0625 1.9689L16.125 9.2814H5.65625L3.0625 1.9689ZM3.0625 18.0314L5.6875 10.7189H16.1562L3.0625 18.0314Z"
                          fill="white"
                        />
                      </g>
                      <defs>
                        <clipPath id="clip0_342_4359">
                          <rect width="20" height="20" fill="white" />
                        </clipPath>
                      </defs>
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
