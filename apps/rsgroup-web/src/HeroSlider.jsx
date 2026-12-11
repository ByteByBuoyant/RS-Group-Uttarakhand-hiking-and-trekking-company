const ELe = "https://rsgrouputtarakhand.in/images/category_winter.heif";
import fetchCategories, { STATIC_CATEGORIES } from "./FetchCategoriesAPI";
const az = fetchCategories;
import React, { useState, useEffect, useRef, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { Mountain, Snowflake, Sun, CloudRain, Compass, Leaf } from "lucide-react";
import { BACKEND_STORAGE_URL } from "@/lib/config";
import { motion } from "framer-motion";

const ICON_MAP = { Snowflake, Sun, CloudRain, Compass, Leaf };

function HeroSlider() {
  const t = useNavigate(),
    [e, n] = React.useState(STATIC_CATEGORIES),
    [a, o] = React.useState(!1);

  React.useEffect(() => {
    (async () => {
      try {
        const c = await az();
        let list = c.data ? [...c.data] : [];
        list = list.map((item) => {
          if (
            item.slug === "winter" ||
            item.name.toLowerCase().includes("winter")
          ) {
            return {
              ...item,
              short_description:
                "Traverse snow-covered trails and magical valleys.",
            };
          }
          return item;
        });
        list = list.map((item) => {
          if (item.slug === "summer") {
            return {
              ...item,
              name: "Summer Trek",
              short_description:
                "Explore lush green meadows, border valleys & alpine passes.",
            };
          }
          if (item.slug === "monsoon" || item.slug === "post-monsoon") {
            return {
              ...item,
              name: "Monsoon Trek",
              short_description:
                "Crisp mountain air, crystal clear peaks & golden meadows.",
            };
          }
          return item;
        });
        if (!list.some((item) => item.slug === "summer")) {
          const winterIndex = list.findIndex(
            (item) =>
              item.slug === "winter" ||
              item.name.toLowerCase().includes("winter")
          );
          const customSummer = {
            id: "summer-custom",
            name: "Summer Trek",
            slug: "summer",
            icon: "Sun",
            image: "category_summer_monsoon.webp",
            short_description: "Explore lush green meadows, border valleys & alpine passes.",
            isLocal: true,
          };
          const customMonsoon = {
            id: "monsoon-custom",
            name: "Monsoon Trek",
            slug: "monsoon",
            icon: "CloudRain",
            image: "category_valley_of_flowers.jpg",
            short_description: "Crisp mountain air, crystal clear peaks & golden meadows.",
            isLocal: true,
          };
          const customAutumn = {
            id: "autumn-custom",
            name: "Autumn Trek",
            slug: "autumn",
            icon: "Leaf",
            image: "category_autumn.jpg",
            short_description: "Golden alpine meadows, crisp mountain air & clear Himalayan views.",
            isLocal: true,
          };
          if (winterIndex !== -1) {
            list.splice(winterIndex + 1, 0, customSummer, customMonsoon, customAutumn);
          } else {
            list.push(customSummer, customMonsoon, customAutumn);
          }
        }
        if (!list.some((item) => item.slug === "autumn")) {
          list.push({
            id: "autumn-custom",
            name: "Autumn Trek",
            slug: "autumn",
            icon: "Leaf",
            image: "category_autumn.jpg",
            short_description: "Golden alpine meadows, crisp mountain air & clear Himalayan views.",
            isLocal: true,
          });
        }
        if (!list.some((item) => item.slug === "customized-tours")) {
          list.push({
            id: "customized-tours-custom",
            name: "Customized Tours",
            slug: "customized-tours",
            route: "/customized-tours",
            icon: "Compass",
            image: "category_customized_tours.jpg",
            short_description:
              "Your Journey, Your Way! Plan a personalized Uttarakhand trip based on your preferred destinations, travel dates, group size, and duration. We create travel experiences tailored just for you.",
            isLocal: true,
          });
        }
        n(list);
      } catch (c) {
        console.error(c);
      } finally {
        o(!1);
      }
    })();
  }, []);
  return a ? (
    <div className="p-6 text-[#6f6357]/60">Loading categories...</div>
  ) : (
    <div className="max-w-6xl mx-auto px-6 md:px-10 mt-12 py-6">
      {
        <div className="flex items-center justify-between mb-5">
          {
            <h2 className="text-2xl font-display font-semibold text-[#2b241d] flex items-center gap-2">
              {<Mountain className="w-6 h-6 text-[#f25b23]" />}Explore by
              Categories
            </h2>
          }
        </div>
      }
      {
        <hr
          className="border-0 h-[1px] bg-[#efe5d5] rounded-full mb-8"
        />
      }
      {
        <div className="flex flex-wrap gap-6">
          {e.map((s, idx) => {
            const c = ICON_MAP[s.icon] || Compass,
              d = s.slug === "winter" || s.name.toLowerCase().includes("winter")
                ? "/category_winter.webp"
                : s.isLocal
                ? `/${s.image}`
                : s.image
                ? `${BACKEND_STORAGE_URL}/${s.image}`
                : ELe;
            return (
              <motion.div
                key={s.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5, scale: 1.02 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => t(s.route || `/alltreks?category=${s.slug}`)}
                className="w-full sm:w-[280px] shrink-0 bg-white rounded-2xl overflow-hidden border border-[#2b241d]/12 hover:border-[#f25b23]/50 active:border-[#f25b23] active:shadow-md shadow-sm cursor-pointer transition-all duration-200"
              >
                {
                  <div className="relative h-36 w-full">
                    {
                      <img
                        src={d}
                        alt={s.name}
                        loading="lazy"
                        decoding="async"
                        className={`h-full w-full object-cover
                             group-hover:scale-110
                             transition-transform duration-500`}
                      />
                    }
                    {
                      <div
                        className={`absolute inset-0 bg-gradient-to-t
                                from-black/50 via-black/20 to-transparent`}
                      />
                    }
                  </div>
                }
                {
                  <div className="p-3">
                    {
                      <div className="flex items-center gap-2 mb-1">
                        {
                          <div
                            className={`p-2 rounded-full
                                  bg-gradient-to-br from-[#f25b23]
                                  via-[#f25b23] to-[#000000]
                                  text-[#2b241d]`}
                          >
                            {React.createElement(c, { className: "w-4 h-4" })}
                          </div>
                        }
                        {
                          <h3
                            className={`text-base font-semibold text-[#2b241d]
                                 group-hover:text-[#f25b23] transition-colors`}
                          >
                            {s.name}
                          </h3>
                        }
                      </div>
                    }
                    {
                      <p className="text-[15px] font-semibold text-[#6f6357] leading-snug line-clamp-2">
                        {s.short_description || "Explore curated treks"}
                      </p>
                    }
                  </div>
                }
              </motion.div>
            );
          })}
        </div>
      }
    </div>
  );
}
export default HeroSlider;
