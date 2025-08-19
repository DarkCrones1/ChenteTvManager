import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";

const PlatformDetalPage = () => {
    const params = useParams<{ id: string }>();
    return (
        <>
            platforms detail page
            <div>Platform ID: {params.id}</div>
            <Link to={"/platform"}>Volver</Link>
        </>
    )
}

export default PlatformDetalPage;