
const claims = [];

const claimsBody = document.getElementById("claimsBody");
const searchClaim = document.getElementById("searchClaim");

function displayClaims(claimList) {

    claimsBody.innerHTML = "";

    if (claimList.length === 0) {
        claimsBody.innerHTML = `
<tr>
<td colspan="7">No claims available</td>
</tr>
`;
        return;
    }

    claimList.forEach(claim => {

        const row = document.createElement("tr");

        let statusClass = claim.status.toLowerCase().replaceAll("_", "-");

        row.innerHTML = `
<td>${claim.claimId}</td>
<td>${claim.userId}</td>
<td>${claim.userName}</td>
<td>${claim.itemDetails}</td>
<td>${claim.itemType}</td>
<td>
                <span class="status ${statusClass}">
                    ${claim.status.replaceAll("_", " ")}
                </span>
</td>
<td>${claim.claimDate}</td>
    `;

        claimsBody.appendChild(row);
    });
}

searchClaim.addEventListener("input", function () {

    const searchValue = this.value.toLowerCase();

    const filteredClaims = claims.filter(claim =>
        String(claim.claimId).toLowerCase().includes(searchValue) ||
        String(claim.userName).toLowerCase().includes(searchValue) ||
        String(claim.itemDetails).toLowerCase().includes(searchValue) ||
        String(claim.status).toLowerCase().includes(searchValue)
    );

    displayClaims(filteredClaims);
});

displayClaims(claims);
