import React from 'react'
import FullPortfolio from '../components/FullPortfolio';
import PortfolioRight from "../components/PortfolioRight";

export default function Portfolio(props) {
    const { project } = props;
    return (
        <div className="row">
            <div className="col-12 col-md-8 py-2">
                <FullPortfolio portfolio={project} />
            </div>
            <div className="col-12 col-md-4 py-2">
                <PortfolioRight />
            </div>
        </div>
    )
}
