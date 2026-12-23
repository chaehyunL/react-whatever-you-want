import React from 'react';
import { Link } from "react-router-dom";

function HomePage() {
    return (
        <>
            <header>
                <h1>이곳은 홈페이지입니다.</h1>
            </header>
            <main>
                <ul>
                    <li>
                        <Link to="./ListPage">출발 정보조회로 이동할 수 있습니다.</Link>
                    </li>
                    <li>
                        <Link to=".ListPage">도착 정보 조회로 이동할 수 있습니다.</Link>
                    </li>
                </ul>
            </main>

        </>

    );
}

export default HomePage;
