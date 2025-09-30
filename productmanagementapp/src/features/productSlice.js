import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
const initialState = {
    products: [],
    isloading: true,
    error: false,
}

//Fetch products//

export const fetchProducts = createAsyncThunk("products/fetchProducts", async () => {
    const response = await fetch(" http://localhost:3000/products");
    return response.data();
})

// Add products//



// created productSlice using redux toolkit//

const productSlice = createSlice({
    name: "products",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(fetchProducts.pending, (state) => {
            state.isloading = true;
        }).addCase(fetchProducts.fulfilled, (state, action) => {
            state = action.payload;
            state.isloading = false;
        }).addCase(fetchProducts.rejected, (state) => {
            state.isloading = false;
            state.error = "error in fetching products"
        })

    }
})

export default productSlice.reducer;