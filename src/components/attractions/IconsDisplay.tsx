import { ActivityType, AttractionType } from "@/data/attractions";
import {
  Trees,
  Building2,
  Waves,
  Mountain,
  ShoppingBasket,
  Utensils,
  Binoculars,
  Landmark,
  Trophy,
  Film,
  TentTree,
  Map,
  Calendar,
  Sparkles,
  Book,
  Heart,
  Coffee,
  // Entertainment,
  // Trophy,
  // Recreation,
  // Museum,
  // Park,
  // Other,
} from "lucide-react";

export default function IconsDisplay({
  items,
}: {
  items: Array<ActivityType | AttractionType | string>;
}) {
  return (
    <div className="flex flex-row gap-2">
      {[...new Set(items)].map((item) => {
        switch (item) {
          case AttractionType.NATURE:
            return (
              <span key={item}>
                <Trees size={20} />
              </span>
            );
          case AttractionType.CITY:
            return (
              <span key={item}>
                <Building2 size={20} />
              </span>
            );
          case AttractionType.BEACH:
            return (
              <span key={item}>
                <Waves size={20} />
              </span>
            );
          case AttractionType.MOUNTAIN:
            return (
              <span key={item}>
                <Mountain size={20} />
              </span>
            );
          case AttractionType.LAKE:
            return (
              <span key={item}>
                <Waves size={20} />
              </span>
            );
          case AttractionType.RIVER:
            return (
              <span key={item}>
                <Waves size={20} />
              </span>
            );
          case AttractionType.SIGHTSEEING:
            return (
              <span key={item}>
                <Binoculars size={20} />
              </span>
            );
          case AttractionType.SHOPPING:
            return (
              <span key={item}>
                <ShoppingBasket size={20} />
              </span>
            );
          case AttractionType.DINING:
            return (
              <span key={item}>
                <Utensils size={20} />
              </span>
            );
          case AttractionType.ENTERTAINMENT:
            return (
              <span key={item}>
                <Film size={20} />
              </span>
            );
          case AttractionType.SPORTS:
            return (
              <span key={item}>
                <Trophy size={20} />
              </span>
            );
          case AttractionType.RECREATION:
            return (
              <span key={item}>
                <TentTree size={20} />
              </span>
            );
          case AttractionType.MUSEUM:
            return (
              <span key={item}>
                <Landmark size={20} />
              </span>
            );
          case AttractionType.PARK:
            return (
              <span key={item}>
                <Trees size={20} />
              </span>
            );
          case ActivityType.TOUR:
            return (
              <span key={item}>
                <Map size={20} />
              </span>
            );
          case ActivityType.EVENT:
            return (
              <span key={item}>
                <Calendar size={20} />
              </span>
            );
          case ActivityType.EXPERIENCE:
            return (
              <span key={item}>
                <Sparkles size={20} />
              </span>
            );
          case ActivityType.ADVENTURE:
            return (
              <span key={item}>
                <Mountain size={20} />
              </span>
            );
          case ActivityType.RELAXATION:
            return (
              <span key={item}>
                <Trees size={20} />
              </span>
            );
          case ActivityType.EDUCATION:
            return (
              <span key={item}>
                <Book size={20} />
              </span>
            );
          case ActivityType.HEALTH:
            return (
              <span key={item}>
                <Heart size={20} />
              </span>
            );
          case ActivityType.FOOD:
            return (
              <span key={item}>
                <Utensils size={20} />
              </span>
            );
          case ActivityType.DRINK:
            return (
              <span key={item}>
                <Coffee size={20} />
              </span>
            );
          case ActivityType.SHOPPING:
            return (
              <span key={item}>
                <ShoppingBasket size={20} />
              </span>
            );
          case ActivityType.GUIDED_TOUR:
            return (
              <span key={item}>
                <Map size={20} />
              </span>
            );
          case ActivityType.SELF_GUIDED:
            return (
              <span key={item}>
                <Map size={20} />
              </span>
            );
          //   case AttractionType.OTHER:
          //     return (
          //       <div key={item}>
          //         <p>{AttractionType.OTHER}</p>
          //       </div>
          //     );
          default:
            return null;
        }
      })}

      {/* <p>{JSON.stringify(items)}</p> */}
    </div>
  );
}
