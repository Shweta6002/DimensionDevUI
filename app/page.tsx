import Image from "next/image";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Head from 'next/head';
import Maintainer from "@/components/Maintainer";
import BuildSoft from "@/components/BuildSoft";

export default function Home() {
  return (
    <main>
      <Head>
        <link
          href="https://fonts.googleapis.com/css2?family=Onest:wght@500&display=swap"
          rel="stylesheet"
        />
      </Head>
      <Header />
      <Hero />
      <Maintainer />
      <BuildSoft />
    </main>
    
  );
}