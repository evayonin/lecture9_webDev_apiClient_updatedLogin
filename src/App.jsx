import {useEffect, useState} from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import axios from "axios";
import CustomButton from "./CustomButton.jsx";
import CustomInput from "./CustomInput.jsx";
import RegistrationPage from "./RegistrationPage.jsx";

function App() {
    const [showLogin, setShowLogin] = useState(true)
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [errorCode, setErrorCode] = useState(0);

    return (
        <>
            {
                // בהרצאה 9 שי הוסיף מסך לוגין אז הוא הפריד בין הלוגין לבין מה שהיה עד עכשיו שזה היה מסך ההרשמה ע״י זה ששם בקומפוננטה נפרדת את המסך של ההרשמה ובוחר מה להציג על ידי ביטוי טרנרי עם משתנה בוליאן.
                showLogin ?
                    <>
                        <CustomInput //ללוגין
                            placeholder={"Enter your username"}
                            value={username}
                            onChange={(event) => {
                                setUsername(event.target.value)
                            }}
                        />
                        <CustomInput //ללוגין
                            type={showPassword ? "text" : "password"} // אם הקאסטום אינפוט קיבל בפרופס טייפ אז הוא יגדיר את הטייפ לפי הטייפ שנשלח מכאן.
                            // לפעמים כן נרצה לראות את הססמה שהכנסנו לדוגמה לבדוק אם הכנסנו נכון ולכן נשתמש במשתנה בוליאני שייתן לנו לבחור אם להשלוח טייפ טקסט כדי לראות שהכנסנו נכון או לשלוח טייפ ססמה כדי שלא יראה את הססמה שמכניסים שם (יראה כנקודות). נוסיף ליד האינפוט כפתור בשביל זה
                            placeholder={"Enter your password: "}
                            value={password}
                            onChange={(event) => {
                                setPassword(event.target.value)
                            }}
                        />
                        <button onClick={() => { // הכפתור להצגת הססמה שמוזנת באינפוט
                            setShowPassword(!showPassword)
                        }}>
                            {showPassword ? "Hide" : "Show"}
                        </button>
                        <CustomButton text={"Login"} action={() => { // שליחת בקשה לשרת בעת לחיצה על לוגין עם הפרטים שהכנסנו
                            axios.get("http://localhost:8989/login?username=" + username + "" +
                                "&password=" + password + "&phone=1234567")
                                .then((response) => {
                                    if (response.data.success) {
                                        alert("Success");
                                    } else {
                                        setErrorCode(response.data.errorCode);
                                    }
                                })

                        }}/>
                        {
                            errorCode > 0 &&
                            <>
                                {
                                    errorCode == 3002 ? // אם הכניס ססמה שגויה במסך לוגין
                                        <>
                                            Wrong Password
                                        </> :
                                        <>
                                            You have no account under this username
                                        </>
                                }
                            </>
                        }
                    </>
                    :
                <RegistrationPage /> // העביר כל מה שהיה בריטרן כאן לקומפוננטת רישום נפרדת כדי להוסיף ״עמוד״ לוגין (^)
            }
        </>
    )
}

export default App
