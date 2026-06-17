import type { NextPage } from 'next'
import Head from 'next/head'
import PageWrapper from '../src/contents/page-essential/page-wrapper'
import Product from '../src/contents/product-page/v1/product'

const Home: NextPage = () => {
    return (
        <PageWrapper>
            <Product />
        </PageWrapper>
    )
}

export default Home
