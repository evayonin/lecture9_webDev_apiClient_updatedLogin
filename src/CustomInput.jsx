function CustomInput (props) {
    return (
        <span   >
                    <input
                        style={{
                            margin: 6,
                            border: 0,
                            borderBottom: "1px solid black",
                            backgroundColor: "transparent"

                        }}
                        placeholder={props.placeholder}
                        value={props.value}
                        onChange={props.onChange}
                        // מה שהוסיף בהרצאה 9:
                        type={props.type ? props.type : "text"} // אם מקבל טייפ בפרופס אז שהטייפ יהיה שווה למה שקיבל ואם לא אז זה יהיה אינפוט מסוג טקסט
                        // שי עשה את זה עבור המקרה שאנחנו מקלידים ססמה במסך של לוגין אז אנחנו לא רוצים שיראו את מה שאנחנו מקלידים אז הוא שולח בפרופס את הטייפ password מבחוץ שיציג את זה כנקודות.
                    />

        </span>
    )
}

export default CustomInput;