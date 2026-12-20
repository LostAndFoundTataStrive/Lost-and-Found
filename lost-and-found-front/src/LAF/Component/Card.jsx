import { useEffect, useState } from "react";
import "./Card.css";

const isPending = (rawStatus) => {
    const s = String(rawStatus || "").toUpperCase();
    return !(
        s === "COMPLETED" ||
        s === "CLAIMED" ||
        s === "RESOLVED" ||
        s === "APPROVED" ||
        s === "RETURNED" ||
        s === "CLOSED"
    );
};

const Card = () => {
    const [counts, setCounts] = useState({ lost: 0, found: 0, claims: 0 });

    const fetchCounts = () => {
        const savedProfile = JSON.parse(localStorage.getItem("laf_user_profile") || "null");
        const loggedInUserId = savedProfile?.userId ? Number(savedProfile.userId) : null;
        const userRole = String(savedProfile?.userRole || savedProfile?.role || "USER").toUpperCase();
        const isOrganization =
            userRole === "ORGANIZATION" || userRole === "ORG" || userRole === "ADMIN";

        Promise.all([
            fetch("http://localhost:8080/lost/fetch").then((res) => res.json()),
            fetch("http://localhost:8080/foundReports/fetch").then((res) => res.json())
        ])
            .then(([lostData, foundData]) => {
                const filterByUser = (list) => {
                    const arr = Array.isArray(list) ? list : [];
                    if (isOrganization) return arr;
                    if (!loggedInUserId) return [];
                    return arr.filter((item) => Number(item.user?.userId) === loggedInUserId);
                };

                const userLost = filterByUser(lostData);
                const userFound = filterByUser(foundData);

                const pendingLost = userLost.filter((item) => isPending(item.status)).length;
                const pendingFound = userFound.filter((item) => isPending(item.status)).length;

                setCounts({
                    lost: userLost.length,
                    found: userFound.length,
                    claims: pendingLost + pendingFound
                });
            })
            .catch((err) => console.error("Error fetching counts:", err));
    };

    useEffect(() => {
        fetchCounts();

        // Automatically re-fetch whenever an item is added, updated, or deleted
        window.addEventListener("laf_data_updated", fetchCounts);
        return () => window.removeEventListener("laf_data_updated", fetchCounts);
    }, []);

    return (
        <div className="card">
            <div className="lost">
                <p>My Lost Reports</p>
                <h1>{counts.lost}</h1>
            </div>
            <div className="found">
                <p>My Found Reports</p>
                <h1>{counts.found}</h1>
            </div>
            <div className="claims">
                <p>Active Claims</p>
                <h1>{counts.claims}</h1>
            </div>
        </div>
    );
};

export default Card;    