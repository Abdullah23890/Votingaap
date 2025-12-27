const totalVoters = 5;
let parties = [
    { name: "PTI", votes: 0, color: "#ff6b6b" },
    { name: "TLP", votes: 0, color: "#1dd1a1" },
    { name: "MQM", votes: 0, color: "#54a0ff" }
];
let votedPeople = [];

function vote(index) {
    let cnic = document.getElementById("cnic").value.trim();
    let age = document.getElementById("age").value;

    if (cnic === "" || age === "") {
        showModal("Please enter CNIC and Age");
        return;
    }
    if (age < 18) {
        showModal("Not Eligible (18+ only)");
        return;
    }
    if (votedPeople.includes(cnic)) {
        showModal("Double vote not allowed!");
        return;
    }
    if (votedPeople.length >= totalVoters) {
        showModal("Voting closed!");
        return;
    }

    parties[index].votes++;
    votedPeople.push(cnic);
    showModal(`You have successfully cast your vote for ${parties[index].name}`);
    resetInputs();
}

function showResult() {
    let output = "";
    let totalVotes = 0;
    let winner = parties[0];

    for (let i = 0; i < parties.length; i++) {
        output += `<b>${parties[i].name}</b> : ${parties[i].votes} votes<br>`;
        totalVotes += parties[i].votes;
        if (parties[i].votes > winner.votes) {
            winner = parties[i];
        }
    }

    let remaining = totalVoters - totalVotes;
    output += `<br><b>Total Voters:</b> ${totalVoters}`;
    output += `<br><b>Votes Done:</b> ${totalVotes}`;
    output += `<br><b>Remaining Voters:</b> ${remaining}`;
    output += `<br><b>Winning Party:</b> ${winner.name}`;

    // Show Bootstrap Modal
    const modalMessage = document.getElementById("modal-message");
    modalMessage.innerHTML = output;

    const modalButtons = document.getElementById("modal-buttons");
    modalButtons.innerHTML = `
        <button class="btn btn-primary" data-bs-dismiss="modal" onclick="resetAll()">Again Poll</button>
        <button class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
    `;

    const modal = new bootstrap.Modal(document.getElementById('voteModal'));
    modal.show();
}

// Show simple message modal
function showModal(message) {
    const modalMessage = document.getElementById("modal-message");
    modalMessage.innerHTML = message;

    const modalButtons = document.getElementById("modal-buttons");
    modalButtons.innerHTML = `<button class="btn btn-primary" data-bs-dismiss="modal" onclick="resetInputs()">OK</button>`;

    const modal = new bootstrap.Modal(document.getElementById('voteModal'));
    modal.show();
}

// Reset input fields
function resetInputs() {
    document.getElementById("cnic").value = "";
    document.getElementById("age").value = "";
}

// Reset everything for a new poll
function resetAll() {
    parties.forEach(p => p.votes = 0);
    votedPeople = [];
    resetInputs();
}