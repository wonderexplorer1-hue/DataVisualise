import type { NextPage } from 'next'
import Landing from '../src/contents/landing-page/v1/landing'
import PageWrapper from '../src/contents/page-essential/page-wrapper'

const Home: NextPage = () => {
  return (
    <PageWrapper>
      <Landing />
    </PageWrapper>
  )
}

export default Home
