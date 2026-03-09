import React from "react";
import Banner from "../Banner/Banner";
import InfiniteFocusCarousel from "../InfiniteFocusCarousel/InfiniteFocusCarousel";
import { useQuery } from "@tanstack/react-query";
import Loading from "../../Shared/Loading/Loading";

export default function Home() {
  const {
    data: clubsData,
    isPending,
    error,
  } = useQuery({
    queryKey: ["clubsData"],
    queryFn: async () => {
      const res = await fetch("http://localhost:5001/clubs");
      if (!res.ok) throw new Error("Failed to fetch clubss");
      return res.json();
    },
  });

  if (isPending) return <Loading></Loading>;
  if (error) return <div>Error: {error.message}</div>;
  return (
    <>
      <Banner></Banner>
      <InfiniteFocusCarousel clubsData={clubsData}></InfiniteFocusCarousel>
    </>
  );
}



// TanStack queary explained:
//https://gemini.google.com/share/e4e360ca06d6

