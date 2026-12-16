import React from "react";
import "./CardSection.css";

function CardSection() {
  const cards = [
  {
    id: 1,
    images: [
      "https://images-cdn.ubuy.co.in/65705b558311aa30913a64e7-kuromi-keychain-ornaments-cute-cartoon.jpg",
      "https://5.imimg.com/data5/ECOM/Default/2024/3/403748549/FI/JQ/QE/217528291/kawaii-kuromi-3d-keychain-bear-hugs-1.jpg",
      "https://img4.dhresource.com/webp/m/0x0/f3/albu/jc/l/13/303a4a39-16c5-4885-9fab-6730bb2d4788.jpg",
      "https://my-test-11.slatic.net/p/bd974dfb5a6232864a9ef515903bde00.jpg",
    ],
    title: "Cute Cartoon Keychain",
    price: "Rs-25",
  },
  {
  id: 2,
  images: [
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWsQz_XI7tZuUOUh2dgltzAy--U8nuSVBoHXP39oZHRw&s=10",
    "https://www.dealsmagnet.com/images/apsara-small-size-softbound-notebook-19x15-5-pages-o-1axIW2bO.jpg",
    "https://cpimg.tistatic.com/04434065/b/4/School-Spiral-Notebook.jpg",
    "https://cdn.fcglcdn.com/brainbees/images/products/zoom/target-publication-single-line-interleaf-notebooks-one-side-blank-unruled-and-one-side-ruled-172-pages-17-x-27-cm-pack-of-3-21260072zzsq.webp",
  ],
  title: "School Notebooks",
  price: "Rs-150",
},
  {
    id: 3,
    images: [
      "https://www.tinyminymo.com/cdn/shop/files/Hello-Kawaii-Gel-Pens-Set-of-6-28_1200x1200.png?v=1745579528",
      "https://image.made-in-china.com/202f0j00kTJobEOqHLrY/Cute-Korean-Cartoon-Animals-Design-School-Student-Gel-Pens-Set-Stationery.webp",
      "https://images-cdn.ubuy.co.in/633ab2e59b2f5c14232dd416-sitake-8-pcs-cute-pens-kawaii-pens-fun.jpg",
      "https://www.creamiicandy.com/wp-content/uploads/2020/09/sweet-peach-pen-kawaii-pens-australia-cute-pens-1000x1000.jpg",
    ],
    title: "Kawaii Gel Pens",
    price: "Rs-25",
  },
  {
  id: 4,
  images: [
    "https://genietravel.com/cdn/shop/products/POLKAPOLKA17SBPIN-8_1000x.jpg?v=1684997625",
    "https://www.khadims.com/cdn/shop/files/30701155000.jpg?v=1769664041",
    "https://genietravel.com/cdn/shop/products/NAUTICALPLUS17SBORN-2.jpg?v=1673417979",
    "https://genietravel.com/cdn/shop/files/3_abe73dd6-8bcc-4619-9d8d-1797b723491b_1800x.jpg?v=1683288840",
  ],
  title: "Indian School Backpack",
  price: "Rs-450",
},
  {
    id: 5,
    images: [
      "https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=800",
      "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800",
      "https://images.unsplash.com/photo-1517842645767-c639042777db?w=800",
      "https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=800",
    ],
    title: "Study Notebook",
    price: "Rs-100",
  },
  {
    id: 6,
    images: [
      "https://images.unsplash.com/photo-1453738773917-9c3eff1db985?w=800",
      "https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?w=800",
      "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800",
      "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=800",
    ],
    title: "Art & Craft Supplies",
    price: "Rs-199",
  },
  {
    id: 7,
    images: [
      "https://images.unsplash.com/photo-1587145820266-a5951ee6f620?w=800",
      "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800",
      "https://images.unsplash.com/photo-1509228468518-180dd4864904?w=800",
      "https://images.unsplash.com/photo-1596495578065-6e0763fa1178?w=800",
    ],
    title: "Geometry & Maths Set",
    price: "Rs-80",
  },
  {
    id: 8,
    images: [
      "https://images.unsplash.com/photo-1544816155-12df9643f363?w=800",
      "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=800",
      "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=800",
      "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=800",
    ],
    title: "Educational Books",
    price: "Rs-250",
  },
];

  return (
    <div className="CardSection">
      <div className="para">
        <p className="para-title">New Arrivals!</p>
      </div>

      <div className="slider-wrapper">
        <div className="slider">
          {[...cards, ...cards].map((item, index1) => (
            <div className="slide-card" key={index1}>
              <div className="card card-sm bg-base-200 shadow">
                <figure className="hover-gallery">
                  {item.images.map((img, idx) => (
                    <img key={idx} src={img} alt={item.title} />
                  ))}
                </figure>

                <div className="card-body">
                  <h2 className="card-title flex justify-between text-base font-semibold">
                    <span>{item.title}</span>
                    <span className="text-sm font-normal">{item.price}</span>
                  </h2>

                  <p className="text-xs opacity-75">
                    High Quality Books with logo
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default CardSection;
