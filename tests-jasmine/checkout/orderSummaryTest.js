import { renderOrderSummary } from "../../scripts/checkout/orderSummary.js";
import {loadFromStorage } from "../../data/cart.js";
import {loadProducts ,loadProductsFetch} from '../../data/products.js';

describe('test suite: renderOrderSummary' ,() =>{

    beforeAll((done) =>{
        loadProductsFetch().then(() =>{
            done();
        })   
    });

    it('displays the cart',() =>{
        document.querySelector('.js-test-container').innerHTML = `
        <div class ="js-order-summary"> </div>
        `;
        const productId1 = 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6';
             spyOn(localStorage,'getItem').and.callFake(()=>{
                return JSON.stringify([{
                    productId: productId1,
                    quantity:1,
                    deliveryOptionId:'1'
                }]);
            });
          loadFromStorage();

          renderOrderSummary();

        expect(
             document.querySelectorAll('.js-cart-item-container').length
            ).toEqual(1);
            
    });
});