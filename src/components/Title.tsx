import { ContainerOutlined } from "@ant-design/icons";

export default function Title(){
    return(
        <div className="w-full p-5 text-center bg-purple-400 mt-6 rounded-md">
            <h2 className="font-bold text-lg"><ContainerOutlined /> Danh sách phim</h2>
            <p>0 phim</p>
        </div>
    )
}