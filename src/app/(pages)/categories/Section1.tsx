import CardList from "@/app/components/card/CardList";
import Title from "@/app/components/title/Title";
import { ICardItem } from "@/app/interfaces/ICardItem";

export default function Section1() {
  const dataCategories: ICardItem[] = [
    {
      image: "/demo/image-6.png",
      title: "Nhạc Trẻ",
      description: "Top 100 Nhạc Trẻ là danh sách 100 ca khúc hot nhất hiện tại của thể loại Nhạc Trẻ",
      link: ""
    },
    {
      image: "/demo/image-6.png",
      title: "Nhạc Trẻ",
      description: "Top 100 Nhạc Trẻ là danh sách 100 ca khúc hot nhất hiện tại của thể loại Nhạc Trẻ",
      link: ""
    },
    {
      image: "/demo/image-6.png",
      title: "Nhạc Trẻ",
      description: "Top 100 Nhạc Trẻ là danh sách 100 ca khúc hot nhất hiện tại của thể loại Nhạc Trẻ",
      link: ""
    },
    {
      image: "/demo/image-6.png",
      title: "Nhạc Trẻ",
      description: "Top 100 Nhạc Trẻ là danh sách 100 ca khúc hot nhất hiện tại của thể loại Nhạc Trẻ",
      link: ""
    },
    {
      image: "/demo/image-6.png",
      title: "Nhạc Trẻ",
      description: "Top 100 Nhạc Trẻ là danh sách 100 ca khúc hot nhất hiện tại của thể loại Nhạc Trẻ",
      link: ""
    },
    {
      image: "/demo/image-6.png",
      title: "Nhạc Trẻ",
      description: "Top 100 Nhạc Trẻ là danh sách 100 ca khúc hot nhất hiện tại của thể loại Nhạc Trẻ",
      link: ""
    },
    {
      image: "/demo/image-6.png",
      title: "Nhạc Trẻ",
      description: "Top 100 Nhạc Trẻ là danh sách 100 ca khúc hot nhất hiện tại của thể loại Nhạc Trẻ",
      link: ""
    },
    {
      image: "/demo/image-6.png",
      title: "Nhạc Trẻ",
      description: "Top 100 Nhạc Trẻ là danh sách 100 ca khúc hot nhất hiện tại của thể loại Nhạc Trẻ",
      link: ""
    },
    {
      image: "/demo/image-6.png",
      title: "Nhạc Trẻ",
      description: "Top 100 Nhạc Trẻ là danh sách 100 ca khúc hot nhất hiện tại của thể loại Nhạc Trẻ",
      link: ""
    },
    {
      image: "/demo/image-6.png",
      title: "Nhạc Trẻ",
      description: "Top 100 Nhạc Trẻ là danh sách 100 ca khúc hot nhất hiện tại của thể loại Nhạc Trẻ",
      link: ""
    }
  ];

  return (
    <>
      <div className="mt-[30px]">
        <Title text="Danh Mục Bài Hát" />
        <CardList data={dataCategories} />
      </div>
    </>
  )
}