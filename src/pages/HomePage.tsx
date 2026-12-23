import { Link } from "react-router-dom";
import departureImage from "../assets/이륙이미지.png";
import arrivalImage from "../assets/이륙이미지.png";
function HomePage() {
    return (
        <>
            <header>
                <h1 className="flex h-30 items-center justify-center bg-gray-400 text-5xl">
                    항공기 운항 정보
                </h1>
            </header>
            <main>
                <div className="flex mt-20 justify-center gap-60">
                    <Link to="./DeparturePage">
                        <img src={departureImage}></img>
                        출발 정보조회로 이동할 수 있습니다.
                    </Link>
                    <Link to="./ArrivalPage">
                        <img src={arrivalImage}></img>
                        도착 정보조회로 이동할 수 있습니다.
                    </Link>
                </div>
            </main>

        </>

    );
}

export default HomePage;
