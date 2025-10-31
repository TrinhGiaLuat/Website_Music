import CardList from "@/app/components/card/CardList";
import Title from "@/app/components/title/Title";
import { ICardItem } from "@/app/interfaces/ICardItem";

export default function Section1() {
  const dataSingers: ICardItem[] = [
    {
      image: "/demo/image-7.png",
      title: "Sơn Tùng M-TP",
      description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
      link: ""
    },
    {
      image: "/demo/image-7.png",
      title: "Sơn Tùng M-TP",
      description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
      link: ""
    },
    {
      image: "/demo/image-7.png",
      title: "Sơn Tùng M-TP",
      description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
      link: ""
    },
    {
      image: "/demo/image-7.png",
      title: "Sơn Tùng M-TP",
      description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
      link: ""
    },
    {
      image: "/demo/image-7.png",
      title: "Sơn Tùng M-TP",
      description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
      link: ""
    },
    {
      image: "/demo/image-7.png",
      title: "Sơn Tùng M-TP",
      description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
      link: ""
    },
    {
      image: "/demo/image-7.png",
      title: "Sơn Tùng M-TP",
      description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
      link: ""
    }
  ];

  return (
    <>
      <div className="mt-[30px]">
        <Title text="Danh Sách Ca Sĩ" />
        <CardList data={dataSingers} />
      </div>
    </>
  )
}