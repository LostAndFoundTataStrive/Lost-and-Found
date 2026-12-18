import "./FoundForm.css";

const FoundForm = () => {
    return (
        <div className="found-form">
            <section className="found-card">
                <h2>Report Found Item</h2>
                <p className="subtitle">
                    Fill in the details of the item you found so the owner can claim it.
                </p>

                <div className="form-grid">
                    <div className="form-group">
                        <label>Category</label>
                        <select defaultValue="">
                            <option value="">Select Category</option>
                            <option value="Electronics">Electronics</option>
                            <option value="Wallets & Cards">Wallets & Cards</option>
                            <option value="Keys">Keys</option>
                            <option value="Bags & Books">Bags & Books</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label>Item Name</label>
                        <input type="text" placeholder="e.g. Black Wallet" />
                    </div>

                    <div className="form-group">
                        <label>Date Found</label>
                        <input type="date" />
                    </div>

                    <div className="form-group">
                        <label>Location</label>
                        <input type="text" placeholder="e.g. Cafeteria" />
                    </div>

                    <div className="form-group full-width">
                        <label>Description</label>
                        <textarea
                            rows="3"
                            placeholder="Color, brand, or distinguishing details..."
                        ></textarea>
                    </div>

                    <div className="form-group full-width">
                        <label>Upload Item Picture</label>
                        <label className="upload-box">
                            <span className="upload-title">+ Click to Upload Picture</span>
                            <span className="upload-sub">Supports JPG, PNG, JPEG</span>
                            <input type="file" accept="image/*" hidden />
                        </label>
                    </div>
                </div>

                <div className="form-actions">
                    <button type="button" className="btn1">Cancel</button>
                    <button type="submit" className="btn2">Submit</button>
                </div>
            </section>
        </div>
    );
};

export default FoundForm;