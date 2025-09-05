import { PlusOutlined } from "@ant-design/icons";
import { Button } from "antd";
import { useState } from "react";

export default function NavBar() {
  const [movie, setMovie] = useState("");
  function Submit() {
    setMovie("");
  }
  return (
    <>
      <div className="w-full shadow-xl bg-white p-5 rounded-md">
        <p className="text-black mb-3">Tên phim</p>
        <div className="flex gap-3">
              <input
                type="text"
                className="bg-white border w-full pl-2 rounded-2"
                placeholder="Nhập tên phim chuẩn bị chiếu..."
                value={movie}
                onChange={(e) => {
                  setMovie(e.target.value);
                }}
              />
              <Button type="primary" icon={<PlusOutlined />} className="h-10">
                Search
              </Button>
        </div>
      </div>
    </>
  );
}
