import ContactSection from "../components/ContactSection";
import HireMeAdd from "../components/HireMeAdd";
import SubscriberSection from "../components/SubscriberSection";
import PortfolioSkeleton from "../components/BlogSkeleton";
import Portfolio from "./Portfolio";
import { Suspense } from "react";

const ProjectPage = async (props) => {
    const searchParam = await props.searchParams;

    const res = await fetch(`https://portfolioapi.arafatrony.com/api/portfolio?id=${searchParam.id}`, {cache: 'no-store'});
    const data = await res.json();
    const project = data[0];

    return (
        <div className='container-fluid'>
            <div className="container">
                <HireMeAdd />

                <Suspense fallback={<PortfolioSkeleton />}>
                    <Portfolio project={project} />
                </Suspense>
            </div>

            <SubscriberSection />
            <ContactSection />
        </div>

    )
}

export default ProjectPage;