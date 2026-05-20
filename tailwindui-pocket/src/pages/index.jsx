/*
 * @Date: 2023-07-05 20:50:28
 * @Author: Bruce Hsu
 * @Description: 
 */
import Head from 'next/head'
import { Reviews } from '@/components/Reviews'

export default function Home() {
  return (
    <>
      <Head>
        <title>Pocket - Invest at the perfect time.</title>
        <meta
          name="description"
          content="By leveraging insights from our network of industry insiders, you’ll know exactly when to buy to maximize profit, and exactly when to sell to avoid painful losses."
        />
      </Head>
      <main>
        <Reviews />
      </main>
    </>
  )
}
