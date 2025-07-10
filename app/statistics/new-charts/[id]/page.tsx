'use client'

import { useParams } from 'next/navigation';
import NewChartPage from '../../newChartPage';

export default function Page() {
    const params = useParams();
    const id = params.id as string;
    
    return <NewChartPage objectId={id} />;
}