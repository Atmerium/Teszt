import './ListForm.css';

export interface ListFormItem {
    user: string;
    line: string;
    onChanges(user: string, line: string): void;
    onLogin(): void;
    errorMsg: string;
}

export const ListForm = (props: ListFormItem) => {
    return (
        <div className="form-container">
            <form onSubmit={(e) => { e.preventDefault(); props.onLogin(); }}>
                <label>
                    User:
                    <input type="text" value={props.user} onChange={(e) => props.onChanges(e.target.value, props.line)} />
                </label>
                <label>
                    Line:
                    <input type="text" value={props.line} onChange={(e) => props.onChanges(props.user, e.target.value)} />
                </label>
                {
                    props.errorMsg ?
                        <p className='text-danger small'>{props.errorMsg}</p> : null
                }
                <button>Upload</button>
            </form>
        </div>
    );
};