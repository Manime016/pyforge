import React,{useState} from 'react';
const projects=[
['Expense tracker','Python collections, validation, JSON',[
['Data model','Represent each transaction as a dictionary with amount in integer paise and category.','def transaction(amount, category):\n    pass','Reject nonpositive amounts and blank categories; return a dictionary. Test 100, 0 and -1.'],
['Aggregation','Group expenses by category without changing the input.','def totals(transactions):\n    result = {}\n    # accumulate amounts\n    return result','Two food expenses of 100 and 200 produce food:300. Empty input produces {}.'],
['Persistence','Save and load a JSON list using a context manager.','import json\ndef save(path, transactions):\n    pass','Round-trip a list through a temporary file; handle missing files explicitly.'],
['CLI and tests','Combine operations behind a command loop.','def main():\n    pass\nif __name__ == "__main__":\n    main()','Support add, list, totals and quit. Invalid input must not terminate the program.']]],
['Log analyzer','Strings, dictionaries, generators',[
['Parse','Parse lines formatted as STATUS PATH, for example 200 /users.','def parse(line):\n    pass','Return an integer status and path. Reject malformed lines.'],
['Stream','Read records lazily from a file.','def records(path):\n    with open(path) as f:\n        pass','Yield parsed records one at a time. Define how malformed lines are handled.'],
['Aggregate','Count requests by status and identify frequent error paths.','def summarize(records):\n    pass','Verify repeated paths and empty input. Do not iterate over a consumed generator twice.'],
['Report','Produce a deterministic JSON report.','def report(summary):\n    pass','Sort ties consistently and test the output on a fixture.']]],
['Task API','FastAPI, SQL, testing',[
['Schemas','Define task input and output separately.','from pydantic import BaseModel, Field\nclass TaskCreate(BaseModel):\n    title: str = Field(min_length=1)','Reject empty titles; output includes id and completed status.'],
['CRUD','Implement create, list, retrieve and update routes.','from fastapi import FastAPI\napp = FastAPI()','Create returns 201; missing task returns 404; invalid input returns 422.'],
['Database','Replace temporary storage with SQLite and SQLAlchemy sessions.','from sqlalchemy import create_engine\nengine = create_engine("sqlite:///tasks.db")','Persist tasks across restart. Roll back failed writes and close sessions.'],
['Integration tests','Use an isolated test database and FastAPI TestClient.','from fastapi.testclient import TestClient\n# client = TestClient(app)','Test creation, retrieval, validation and missing records without touching production data.']]],
['Prediction service','ML evaluation, API validation',[
['Dataset','Define numeric features and a target; split before fitting.','from sklearn.model_selection import train_test_split','Use a fixed random seed and keep the test set separate.'],
['Baseline','Compare mean prediction against linear regression.','from sklearn.dummy import DummyRegressor\nfrom sklearn.linear_model import LinearRegression','Report held-out MAE for both models.'],
['Serving','Validate incoming features and return a numeric prediction.','from pydantic import BaseModel\nclass Features(BaseModel):\n    x: float','Use the same feature order and preprocessing as training.'],
['Reliability','Test invalid input and document limitations.','def test_prediction():\n    pass','Test finite output and invalid request handling. Do not claim accuracy beyond evaluation.']]],
['Inventory manager','OOP, invariants, tests',[
['Model','Create Product and Inventory classes.','class Inventory:\n    def __init__(self):\n        self.stock = {}','Independent instances must not share stock.'],
['Operations','Add and remove quantities safely.','def remove(self, sku, quantity):\n    pass','Reject negative quantities and insufficient stock without changing state.'],
['Reporting','List low-stock products and sort by quantity.','def low_stock(self, threshold):\n    pass','Test empty inventory and exact threshold.'],
['Testing','Write regression tests for invalid updates.','def test_insufficient_stock():\n    pass','Confirm failed operations leave inventory unchanged.']]],
['Webhook retry simulator','Queues, time, failure handling',[
['Event model','Represent event ID, payload, attempts and status.','from dataclasses import dataclass\n@dataclass\nclass Event:\n    id: str\n    attempts: int = 0','Create independent events with zero attempts.'],
['Retry policy','Calculate capped exponential retry delays.','def delay(attempt):\n    pass','For attempts 0,1,2 return 1,2,4 seconds; cap at 60.'],
['Delivery simulation','Inject a fake sender that returns success or failure.','def deliver(event, sender):\n    pass','Successful events stop retrying; failed events increment attempts.'],
['Dead letter queue','Move exhausted events into a separate collection.','def process(events, sender, max_attempts=3):\n    pass','Test repeated failure, eventual success and duplicate IDs.']]]
];
export default function Projects(){const [index,I]=useState(0),[checks,C]=useState(()=>{try{return JSON.parse(localStorage.getItem('pyforge-projects')||'{}')}catch{return {}}});const p=projects[index];function toggle(key){const next={...checks,[key]:!checks[key]};C(next);try{localStorage.setItem('pyforge-projects',JSON.stringify(next))}catch{}}return <div className="library"><h1>Guided project studio</h1><p>Build locally in VS Code. Each milestone includes starter code and acceptance criteria. Check off a milestone only after testing it.</p><div className="actions">{projects.map((x,i)=><button key={x[0]} className={index===i?'primary':''} onClick={()=>I(i)}>{x[0]}</button>)}</div><article><h2>{p[0]}</h2><p>{p[1]}</p><progress max={p[2].length} value={p[2].filter((_,i)=>checks[index+'-'+i]).length}/>{p[2].map(([title,task,starter,criteria],i)=><details key={index+'-'+i} open={i===0||undefined}><summary>Milestone {i+1}: {title}</summary><p>{task}</p><pre>{starter}</pre><h3>Acceptance criteria</h3><p>{criteria}</p><label><input type="checkbox" checked={!!checks[index+'-'+i]} onChange={()=>toggle(index+'-'+i)}/> Implemented and tested locally</label></details>)}</article></div>}
