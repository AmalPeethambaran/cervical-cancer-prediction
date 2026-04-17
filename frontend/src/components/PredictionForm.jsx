import React, { useState } from 'react';
import axios from 'axios';

const PredictionForm = ({ setResult }) => {
    const [formData, setFormData] = useState({
        'Age': '',
        'Number of sexual partners': '',
        'First sexual intercourse': '',
        'Num of pregnancies': '',
        'Smokes': '0',
        'Smokes (years)': '0',
        'Smokes (packs/year)': '0',
        'Hormonal Contraceptives': '0',
        'Hormonal Contraceptives (years)': '0',
        'IUD': '0',
        'IUD (years)': '0',
        'STDs': '0',
        'STDs (number)': '0',
        'STDs:condylomatosis': '0',
        'STDs:cervical condylomatosis': '0',
        'STDs:vaginal condylomatosis': '0',
        'STDs:vulvo-perineal condylomatosis': '0',
        'STDs:syphilis': '0',
        'STDs:pelvic inflammatory disease': '0',
        'STDs:genital herpes': '0',
        'STDs:molluscum contagiosum': '0',
        'STDs:AIDS': '0',
        'STDs:HIV': '0',
        'STDs:Hepatitis B': '0',
        'STDs:HPV': '0',
        'STDs: Number of diagnosis': '0',
        'Dx:Cancer': '0',
        'Dx:CIN': '0',
        'Dx:HPV': '0',
        'Dx': '0',
        'Hinselmann': '0',
        'Schiller': '0',
        'Citology': '0'
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post('http://127.0.0.1:5000/predict', formData);
            setResult(response.data);
        } catch (error) {
            console.error('Error predicting:', error);
            alert('Error making prediction. Ensure backend is running.');
        }
    };

    const renderInput = (name, type = "number", label = name) => (
        <div className="form-group" key={name}>
            <label>{label}</label>
            <input
                type={type}
                name={name}
                value={formData[name]}
                onChange={handleChange}
                step="any"
            />
        </div>
    );

    const renderSelect = (name, label = name) => (
        <div className="form-group" key={name}>
            <label>{label}</label>
            <select name={name} value={formData[name]} onChange={handleChange}>
                <option value="0">No</option>
                <option value="1">Yes</option>
            </select>
        </div>
    );

    return (
        <form className="prediction-form" onSubmit={handleSubmit}>
            {/* Demographics */}
            {renderInput('Age')}
            {renderInput('Number of sexual partners')}
            {renderInput('First sexual intercourse')}
            {renderInput('Num of pregnancies')}

            {/* Habits */}
            {renderSelect('Smokes')}
            {formData['Smokes'] === '1' && (
                <>
                    {renderInput('Smokes (years)')}
                    {renderInput('Smokes (packs/year)')}
                </>
            )}

            {/* Contraceptives */}
            {renderSelect('Hormonal Contraceptives')}
            {formData['Hormonal Contraceptives'] === '1' && renderInput('Hormonal Contraceptives (years)')}

            {renderSelect('IUD')}
            {formData['IUD'] === '1' && renderInput('IUD (years)')}

            {/* STDs */}
            {renderSelect('STDs', 'History of STDs')}
            {formData['STDs'] === '1' && renderInput('STDs (number)')}

            {renderSelect('STDs:condylomatosis')}
            {renderSelect('STDs:cervical condylomatosis')}
            {renderSelect('STDs:vaginal condylomatosis')}
            {renderSelect('STDs:vulvo-perineal condylomatosis')}
            {renderSelect('STDs:syphilis')}
            {renderSelect('STDs:pelvic inflammatory disease')}
            {renderSelect('STDs:genital herpes')}
            {renderSelect('STDs:molluscum contagiosum')}
            {renderSelect('STDs:AIDS')}
            {renderSelect('STDs:HIV')}
            {renderSelect('STDs:Hepatitis B')}
            {renderSelect('STDs:HPV')}
            {renderInput('STDs: Number of diagnosis')}

            {/* Medical History */}
            {renderSelect('Dx:Cancer')}
            {renderSelect('Dx:CIN')}
            {renderSelect('Dx:HPV')}
            {renderSelect('Dx')}

            {/* Tests */}
            {renderSelect('Hinselmann')}
            {renderSelect('Schiller')}
            {renderSelect('Citology')}

            <button type="submit" className="submit-btn">Predict Probability</button>
        </form>
    );
};

export default PredictionForm;
