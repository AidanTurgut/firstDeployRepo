import React from 'react';
import { createRoot } from 'react-dom/client';
import ReactDOM from 'react-dom/client';
function GoalsList() {
    const goalsList=<div className="goalsContainer">
    <h3>My goals</h3>
    <ul>
        <li>Learn React</li>
        <li>Build a React app</li>
        <li>Learn how to deploy apps</li>
    </ul>
</div>;
return goalsList;
}
export default GoalsList;

