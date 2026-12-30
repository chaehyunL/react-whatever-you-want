import { useQuery } from "@tanstack/react-query";
import { getArrivals } from "../api/flightsInformation";

export default function ArrivalPage() {
    const { data, isPending, isError } = useQuery({
        queryKey: ["flights", "arrivals"],
        queryFn: getArrivals,
    });

    if(isPending) return <p>도착 항공편을 조회중입니다...</p>
    if(isError)return <p>도착 항공편 정보를 불러오지 못했습니다.</p>

    return (
        <>
            <main>
                <p>날짜별 도착하는 항공기를 조회할 수 있습니다.</p>
                <pre>{JSON.stringify(data,null,2)}</pre>
            </main>
        </>
    );
}

