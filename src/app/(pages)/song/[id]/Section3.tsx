import SongList2 from "@/app/components/song/SongList2";
import Title from "@/app/components/title/Title";
import { ISongItem } from "@/app/interfaces/ISongItem";

export default function Section3() {
  const data: ISongItem[] = [
    {
      image: "/demo/image-3.png",
      title: "Cô Phòng",
      singer: "Hồ Quang Hiếu, Huỳnh Văn",
      time: "4:32"
    },
    {
      image: "/demo/image-3.png",
      title: "Cô Phòng",
      singer: "Hồ Quang Hiếu, Huỳnh Văn",
      time: "4:32"
    },
    {
      image: "/demo/image-3.png",
      title: "Cô Phòng",
      singer: "Hồ Quang Hiếu, Huỳnh Văn",
      time: "4:32"
    }
  ];

  return (
    <>
      <div className="mt-[30px]">
        <Title text="Bài Hát Cùng Danh Mục" />
        <SongList2 data={data} />
      </div>
    </>
  )
}