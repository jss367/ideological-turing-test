let topics;

fetch('topics.json')
    .then(response => response.json())
    .then(data => topics = data);

let currentTopic = null;
let currentPosition = null;

function randomizePosition() {
    const positions = currentTopic.positions;
    currentPosition = positions[Math.floor(Math.random() * positions.length)];
    document.getElementById('position').textContent = `You need to argue: ${currentPosition}`;
}

document.getElementById('randomizeTopicBtn').addEventListener('click', function() {
    currentTopic = topics[Math.floor(Math.random() * topics.length)];
    document.getElementById('topic').textContent = `Your topic is: ${currentTopic.topic}`;

    if (currentPosition !== null) {
        randomizePosition();
    }

    document.getElementById('result').classList.add('show');
});

document.getElementById('randomizePositionBtn').addEventListener('click', function() {
    if (!currentTopic) {
        alert('You must randomize the topic first.');
        return;
    }

    randomizePosition();
});
