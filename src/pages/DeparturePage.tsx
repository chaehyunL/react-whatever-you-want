import { useQuery } from "@tanstack/react-query";
import { getDepartures } from "../api/flightsInformation";


export default function DeparturePage() {
    const { data, isPending, isError } = useQuery({
        queryKey: ["flights", "departures"],
        queryFn: getDepartures,
    });

    if (isPending) return <p>출발 항공기편을 조회중입니다...</p>
    if (isError) return <p>출발 항공기편 정보를 불러오지 못했습니다...</p>

    return (
        <>
            <main>
                <p>날짜별 출발하는 항공기를 조회할 수 있습니다.</p>
                <pre>{JSON.stringify(data, null, 2)}</pre>
            </main>
        </>
    );
}

