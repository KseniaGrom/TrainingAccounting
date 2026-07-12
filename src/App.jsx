import React from 'react';
import './App.css';
import StepForm from './components/StepForm';
import StepTable from './components/StepTable';
import useSteps from './hooks/useSteps';

function App() {
    const { steps, addStep, deleteStep } = useSteps();

    return (
        <div className="app">
            <StepForm onAdd={addStep} />

            {steps.length > 0 ? (
                <StepTable steps={steps} onDelete={deleteStep} />
            ) : (
                <div className="empty-state">
                    <p>Нет данных о тренировках</p>
                    <span>Добавьте первую запись выше</span>
                </div>
            )}
        </div>
    );
}

export default App;