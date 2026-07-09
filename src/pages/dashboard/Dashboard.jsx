import DashboardLayout from "../../components/layout/DashboardLayout";

export default function Dashboard() {

    const stats = [
        {
            title: "Total Cohorts",
            value: 18
        },
        {
            title: "Candidates",
            value: 846
        },
        {
            title: "Trainers",
            value: 24
        },
        {
            title: "Certificates Issued",
            value: 612
        }
    ];

    return (

        <DashboardLayout title="Dashboard">

            <div className="stats-grid">

                {

                    stats.map((item,index)=>(

                        <div className="card" key={index}>

                            <h3>{item.title}</h3>

                            <h1>{item.value}</h1>

                        </div>

                    ))

                }

            </div>

            <div className="card" style={{marginTop:"30px"}}>

                <h2>Recent Cohorts</h2>

                <table>

                    <thead>

                        <tr>

                            <th>Cohort</th>
                            <th>Domain</th>
                            <th>Region</th>
                            <th>Candidates</th>

                        </tr>

                    </thead>

                    <tbody>

                        <tr>

                            <td>C001</td>
                            <td>PGT Physics</td>
                            <td>Delhi</td>
                            <td>48</td>

                        </tr>

                        <tr>

                            <td>C002</td>
                            <td>TGT Maths</td>
                            <td>Jaipur</td>
                            <td>45</td>

                        </tr>

                        <tr>

                            <td>C003</td>
                            <td>PGT Chemistry</td>
                            <td>Lucknow</td>
                            <td>52</td>

                        </tr>

                    </tbody>

                </table>

            </div>

        </DashboardLayout>

    );

}