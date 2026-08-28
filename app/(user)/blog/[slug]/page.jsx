import { Suspense } from "react";
import ContactSection from "../../components/ContactSection";
import HireMeAdd from "../../components/HireMeAdd";
import SubscriberSection from "../../components/SubscriberSection";
import BlogSkeleton from "../../components/BlogSkeleton";
import Blog from "./Blog";
 
export async function generateMetadata({ params }) {
    const { slug } = await params;

    try {
        const response = await fetch(
            `https://portfolioapi.arafatrony.com/api/blog?slug=${encodeURIComponent(slug)}`,
            {
                next: {
                    revalidate: 60,
                },
            }
        );

        if (!response.ok) {
            return {
                title: "Blog | Arafat Rony",
            };
        }

        const posts = await response.json();
        const post = posts?.[0];

        if (!post) {
            return {
                title: "Blog | Arafat Rony",
            };
        }

        const title = post.title;
        const description = post.meta_description;
        const image = post.image;
        const url = `https://www.arafatrony.com/blog/${post.slug}`;

        return {
            title,
            description,

            alternates: {
                canonical: url,
            },

            openGraph: {
                title,
                description,
                url,
                siteName: "Arafat Rony",
                type: "article",

                images: [
                    {
                        url: image,
                        width: 1200,
                        height: 630,
                        alt: title,
                    },
                ],
            },

            twitter: {
                card: "summary_large_image",
                title,
                description,
                images: [image],
            },
        };
    } catch (error) {
        return {
            title: "Blog | Arafat Rony",
        };
    }
}

const SingleBlog = async (props) => {
    
    const params = await props.params;
    const slug = await params.slug;

    return (
        <div className='container-fluid'>
            <div className="container">
                <HireMeAdd />

                <Suspense fallback={<BlogSkeleton />}>
                    <Blog slug={slug} />
                </Suspense>
            </div>

            <SubscriberSection />
            <ContactSection />
        </div>

    )
}

export default SingleBlog