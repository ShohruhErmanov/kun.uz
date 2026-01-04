import { useState, useEffect } from "react";
import logo from "../../assets/logo.png";

function Nav() {
  const [open, setOpen] = useState(false);
  const [rates, setRates] = useState([]);
  const [active, setActive] = useState("all");

  useEffect(() => {
    fetch("https://cbu.uz/uz/arkhiv-kursov-valyut/json/")
      .then((res) => res.json())
      .then((data) => {
        const usd = data.find((i) => i.Ccy === "USD");
        const rub = data.find((i) => i.Ccy === "RUB");
        setRates([usd, rub]);
      });
  }, []);

  const menuList = [
    { id: 1, title: "Barchasi", slug: "all" },
    { id: 2, title: "O‘zbekiston", slug: "uzbekistan" },
    { id: 3, title: "Jahon", slug: "world" },
    { id: 4, title: "Iqtisodiyot", slug: "economy" },
    { id: 5, title: "Jamiyat", slug: "society" },
    { id: 6, title: "Fan va Texnika", slug: "science" },
    { id: 7, title: "Sport", slug: "sport" },
    { id: 8, title: "Light", slug: "light" },
    { id: 9, title: "Business class", slug: "business" },
    { id: 10, title: "Audio", slug: "audio" },
  ];

  return (
    <>
      <nav className="container mx-auto flex justify-between mt-[20px] mb-[20px] items-center">
        <a href="">
          <img src={logo} alt="" />
        </a>
        <ul className="flex items-center gap-x-[40px]">
          <li>
            <a href="">
              <select
                name="#!"
                id=""
                className="text-lg font-normal leading-[100%] font-inter"
              >
                <option
                  value=""
                  className="text-lg font-normal leading-[100%] font-inter"
                >
                  Kotegoriyalar
                </option>
              </select>
            </a>
          </li>
          <li>
            <a href="">
              <select
                name="#!"
                id=""
                className="text-lg font-normal leading-[100%] font-inter"
              >
                <option
                  value=""
                  className="text-lg font-normal leading-[100%] font-inter"
                >
                  Hudud
                </option>
              </select>
            </a>
          </li>
          <li>
            <a
              href=""
              className="text-lg font-normal leading-[100%] font-inter"
            >
              Media
            </a>
          </li>
        </ul>

        <ul className="flex items-center gap-x-[20px]">
          <li>
            {!open && (
              <a href="#!" onClick={() => setOpen(true)}>
                <i class="fa-solid fa-magnifying-glass fa-2x"></i>
              </a>
            )}
            {open && (
              <div className="flex items-center">
                <input
                  type="text"
                  placeholder="Qidiruv"
                  className="py-[5px] px-[10px] border-2 rounded-md border-[#666666] w-[500px]"
                />
                <a href="#!" onClick={() => setOpen(false)}>
                  <li>
                    <i class="fa-solid fa-x fa-2x"></i>
                  </li>
                </a>
              </div>
            )}
          </li>
          <li>
            <select
              name=""
              id=""
              className="text-[15px] font-normal leading-[100%] font-inter"
            >
              <option value="">O'zbek tili</option>
              <option value="">Rus tili</option>
            </select>
          </li>
          <li className="flex gap-x-[20px]">
            {rates.map((r) => (
              <span className="text-[15px] font-normal leading-[100%] font-inter">
                {r.Ccy} {r.Rate}
              </span>
            ))}
          </li>
        </ul>
      </nav>

      <div className="bg-[#F7F7F7]">
        <ul className="container mx-auto flex justify-center gap-x-[40px] pt-[20px] pb-[20px]">
          {menuList.map(list => (
            <li key={list.id}>
              <a href={active} className="text-[15px] font-normal font-inter leading-[100%] text-[#666666]" onClick={() => setActive(list.slug)}>{list.title}</a>
            </li>
          ))}
        </ul>

      </div>
    </>
  );
}

export default Nav;
