import React, { useState, useEffect } from 'react';

// Menu items with vegetarian/non-vegetarian classification
const menuItems = {
  starters: [
    { name: 'Gobi 65', price: 150, image: 'https://tse4.mm.bing.net/th/id/OIP.7MknuL_OpzZITvrt-mJeWAHaFj?pid=Api&P=0&h=180', isVeg: true },
    { name: 'Paneer Tikka', price: 200, image: 'https://tse1.mm.bing.net/th/id/OIP.mAs-ziEDbpRhyQ9PLZ4urgHaE7?pid=Api&P=0&h=180', isVeg: true },
    { name: 'Hara Bhara Kebab', price: 180, image: 'https://tse1.mm.bing.net/th/id/OIP.kFs8WJj23yq7Dxhbz2HYlwHaIV?pid=Api&P=0&h=180', isVeg: true },
    { name: 'Veg Spring Rolls', price: 140, image: 'https://tse3.mm.bing.net/th/id/OIP.6JvqqWG0GazPO_U1h-8GJQHaEQ?pid=Api&P=0&h=180', isVeg: true },
    { name: 'Mushroom 65', price: 160, image: 'https://tse4.mm.bing.net/th/id/OIP.jm4-jFY-C7pkjMcOIXwdqQHaEK?pid=Api&P=0&h=180', isVeg: true },
    { name: 'Chicken Lollipop', price: 220, image: 'https://tse2.mm.bing.net/th/id/OIP.ErKe1c8Y2ke9qvpCdCjI0gHaLJ?pid=Api&P=0&h=180', isVeg: false },
    { name: 'Chilli Chicken', price: 240, image: 'https://tse4.mm.bing.net/th/id/OIP.b3_tL3HrkzTS1hyVeWqorgHaFj?pid=Api&P=0&h=180', isVeg: false },
    { name: 'Fish Fry', price: 280, image: 'https://tse4.mm.bing.net/th/id/OIP.62aYBCXRk1QO8cCNxBaQpgHaE7?pid=Api&P=0&h=180', isVeg: false },
    { name: 'Prawns Kebab', price: 300, image: 'https://tse1.mm.bing.net/th/id/OIP.lz5NyQQu3SH0pjU7f1K2hwHaHa?pid=Api&P=0&h=180', isVeg: false },
    { name: 'Tandoori Chicken', price: 350, image: 'https://tse2.mm.bing.net/th/id/OIP.7i3YS14pYYvW8cLr7ZmqLwHaEK?pid=Api&P=0&h=180', isVeg: false },
  ],
  biryanis: [
    { name: 'Chicken Biryani', price: 250, image: 'https://tse1.mm.bing.net/th/id/OIP.rxwa_V3Ms5Lc3GZoQ2xNiAHaHa?pid=Api&P=0&h=180', isVeg: false },
    { name: 'Veg Biryani', price: 220, image: 'https://tse1.mm.bing.net/th/id/OIP.9Ukx4bH1XJkL2KWy9ffn3gHaFj?pid=Api&P=0&h=180', isVeg: true },
    { name: 'Mutton Biryani', price: 300, image: 'https://tse4.mm.bing.net/th/id/OIP.kwb95xbmxXLBd5GOtfwwIAHaFj?pid=Api&P=0&h=180', isVeg: false },
    { name: 'Egg Biryani', price: 200, image: 'https://tse2.mm.bing.net/th/id/OIP.Tlhfw35ECmafJJoxUw21kgHaHa?pid=Api&P=0&h=180', isVeg: false },
    { name: 'Prawns Biryani', price: 280, image: 'https://tse2.mm.bing.net/th/id/OIP.vc4Bxr1-W4yOktf29DYlhgHaEK?pid=Api&P=0&h=180', isVeg: false },
    { name: 'Paneer Biryani', price: 240, image: 'https://tse1.mm.bing.net/th/id/OIP.bywIBqR7BsxTwoFvwgiehgHaEO?pid=Api&P=0&h=180', isVeg: true },
    { name: 'Hyderabadi Biryani', price: 260, image: 'https://tse2.mm.bing.net/th/id/OIP.3iy-msmXsZ16zPWRT8ibOQHaE8?pid=Api&P=0&h=180', isVeg: false },
    { name: 'Fish Biryani', price: 290, image: 'https://tse4.mm.bing.net/th/id/OIP.iVZw9a-rM331ThLJu3X1GwHaEK?pid=Api&P=0&h=180', isVeg: false },
    { name: 'Dum Biryani', price: 270, image: 'https://tse2.mm.bing.net/th/id/OIP.b7XdZYEUOzuG4wqYx0R06AHaE8?pid=Api&P=0&h=180', isVeg: false },
    { name: 'Kebab Biryani', price: 310, image: 'https://tse2.mm.bing.net/th/id/OIP.rTtXGvuD2eaItpX9XgKvBgHaHa?pid=Api&P=0&h=180', isVeg: false },
  ],
  nuggets: [
    { name: 'Chicken Nuggets', price: 180, image: 'https://tse3.mm.bing.net/th/id/OIP.54JLdjjsly78jNY_QTrYngHaE7?pid=Api&P=0&h=180', isVeg: false },
    { name: 'Veg Nuggets', price: 160, image: 'https://tse4.mm.bing.net/th/id/OIP.lzGCTATnRIHWkwcvQvN_KgHaFj?pid=Api&P=0&h=180', isVeg: true },
    { name: 'Fish Nuggets', price: 200, image: 'https://tse1.mm.bing.net/th/id/OIP.UnLDwY_DA02oIBfmop8m8AHaFj?pid=Api&P=0&h=180', isVeg: false },
    { name: 'Cheese Nuggets', price: 190, image: 'https://tse4.mm.bing.net/th/id/OIP.67wtmllUtU4caNtkxDqOgQHaFX?pid=Api&P=0&h=180', isVeg: true },
    { name: 'Potato Nuggets', price: 150, image: 'https://tse1.mm.bing.net/th/id/OIP.yGCDWm0gJ__SZGsjAoRj7gHaEK?pid=Api&P=0&h=180', isVeg: true },
    { name: 'Corn Nuggets', price: 170, image: 'https://tse2.mm.bing.net/th/id/OIP.0SJS-iA_nO6pkVC_gluVfQHaE8?pid=Api&P=0&h=180', isVeg: true },
    { name: 'Onion Rings', price: 130, image: 'https://tse3.mm.bing.net/th/id/OIP.qzvmZHo-UdkslZKDyb52TAHaIo?pid=Api&P=0&h=180', isVeg: true },
    { name: 'Jalapeno Poppers', price: 210, image: 'https://tse1.mm.bing.net/th/id/OIP.QATH0D_TzZapUS69e6T58wHaJ_?pid=Api&P=0&h=180', isVeg: true },
    { name: 'Mozzarella Sticks', price: 230, image: 'https://tse2.mm.bing.net/th/id/OIP.35VkVKJM7LO2NhH9IKEXGAHaHE?pid=Api&P=0&h=180', isVeg: true },
    { name: 'Broccoli Bites', price: 180, image: 'https://tse3.mm.bing.net/th/id/OIP.MdLwHuTcmE2ojH0IpLeQYwHaLG?pid=Api&P=0&h=180', isVeg: true },
  ],
  delights: [
    { name: 'Gulab Jamun', price: 80, image: 'https://tse2.mm.bing.net/th/id/OIP.povaUd1_FMyb0x0mjclU8gHaHY?pid=Api&P=0&h=180', isVeg: true },
    { name: 'Rasgulla', price: 70, image: 'https://tse4.mm.bing.net/th/id/OIP.Ltea0aHKvaqoJ2nLjtNyrAHaHa?pid=Api&P=0&h=180', isVeg: true },
    { name: 'Gajar Halwa', price: 90, image: 'https://tse2.mm.bing.net/th/id/OIP.5xuqDlq39IWyqLl5AH8iHgHaE5?pid=Api&P=0&h=180', isVeg: true },
    { name: 'Jalebi', price: 60, image: 'https://tse4.mm.bing.net/th/id/OIP.r3XUeT9DYpmS_O9p7YzHCgHaEK?pid=Api&P=0&h=180', isVeg: true },
    { name: 'Rabri', price: 100, image: 'https://tse4.mm.bing.net/th/id/OIP.iKnQD8Z5XhceQuoO_4LQaAHaLH?pid=Api&P=0&h=180', isVeg: true },
    { name: 'Kulfi', price: 85, image: 'https://tse1.mm.bing.net/th/id/OIP.kozaWFYepjtHh9d8deIiGQHaHa?pid=Api&P=0&h=180', isVeg: true },
    { name: 'Kheer', price: 75, image: 'https://tse4.mm.bing.net/th/id/OIP.IunqA0aCDLxkqFopFaoMBwHaHa?pid=Api&P=0&h=180', isVeg: true },
    { name: 'Shahi Tukda', price: 110, image: 'https://tse3.mm.bing.net/th/id/OIP.KxdaPfVv44GhKDM7WYgp1gHaEK?pid=Api&P=0&h=180', isVeg: true },
    { name: 'Soan Papdi', price: 95, image: 'https://tse2.mm.bing.net/th/id/OIP.t8-3_YvdvnKRCI3ZXn9qlwHaFm?pid=Api&P=0&h=180', isVeg: true },
    { name: 'Balushahi', price: 80, image: 'https://tse2.mm.bing.net/th/id/OIP.KDltfeAKw9wdv7EEhodFHgHaLH?pid=Api&P=0&h=180', isVeg: true },
  ],
  breakfast: [
    { name: 'Dosa', price: 60, image: 'https://tse2.mm.bing.net/th/id/OIP.klQZ6ZQwetu5XLKYhbxt3wHaHa?pid=Api&P=0&h=180', isVeg: true },
    { name: 'Idli', price: 50, image: 'https://tse4.mm.bing.net/th/id/OIP.ia3E9RgSk5nV00Gy7woiPQHaFN?pid=Api&P=0&h=180', isVeg: true },
    { name: 'Vada', price: 40, image: 'https://tse2.mm.bing.net/th/id/OIP.cSzdwdiqW2nwfIkVl9MG3gHaLH?pid=Api&P=0&h=180', isVeg: true },
    { name: 'Upma', price: 55, image: 'https://tse2.mm.bing.net/th/id/OIP.atiyDeMcp2s86Tt957xlGAHaHb?pid=Api&P=0&h=180', isVeg: true },
    { name: 'Puri Sabzi', price: 70, image: 'https://tse4.mm.bing.net/th/id/OIP.zdL9oqDGQ1EzQ38RQnyRswHaE8?pid=Api&P=0&h=180', isVeg: true },
    { name: 'Paratha', price: 65, image: 'https://tse2.mm.bing.net/th/id/OIP.R-Fws5PCzxHr8v4OFDguMgHaLH?pid=Api&P=0&h=180', isVeg: true },
    { name: 'Masala Dosa', price: 80, image: 'https://tse4.mm.bing.net/th/id/OIP.-5Fp_oVD7aU6iT5PJ4Y2PQAAAA?pid=Api&P=0&h=180', isVeg: true },
    { name: 'Uttapam', price: 75, image: 'https://tse4.mm.bing.net/th/id/OIP.lRw1y2Xtb7nnhA6SMIJBRgHaHa?pid=Api&P=0&h=180', isVeg: true },
    { name: 'Medu Vada', price: 45, image: 'https://tse4.mm.bing.net/th/id/OIP.DOsgWw3hkeZxagj6x_HESgHaGE?pid=Api&P=0&h=180', isVeg: true },
    { name: 'Poha', price: 50, image: 'https://tse3.mm.bing.net/th/id/OIP.ZsCaI29oI7giODovVDE6PwHaHa?pid=Api&P=0&h=180', isVeg: true },
  ],
  drinks: [
    { name: 'Coca-Cola', price: 40, image: 'https://tse1.mm.bing.net/th/id/OIP.RbRtpTkzdSLrwAJ48UDqEQHaHa?pid=Api&P=0&h=180', isVeg: true },
    { name: 'Sprite', price: 40, image: 'https://tse3.mm.bing.net/th/id/OIP.XEUep-1HQEA5xtwEFMLE8QHaHa?pid=Api&P=0&h=180', isVeg: true },
    { name: 'Mango Lassi', price: 90, image: 'https://tse2.mm.bing.net/th/id/OIP.LbJJMarRPB5MK8NlUtmqKQHaLH?pid=Api&P=0&h=180', isVeg: true },
    { name: 'Sweet Lassi', price: 80, image: 'https://tse1.mm.bing.net/th/id/OIP.4r9caeSQD892ilP0WN6vzwHaHa?pid=Api&P=0&h=180', isVeg: true },
    { name: 'Fresh Lime Soda', price: 70, image: 'https://tse1.mm.bing.net/th/id/OIP.oP0y2V71ceuu9W55rBxZowHaHa?pid=Api&P=0&h=180', isVeg: true },
    { name: 'Buttermilk', price: 60, image: 'https://tse1.mm.bing.net/th/id/OIP.psK3rAelPcRhTRxvl9KGUAHaD4?pid=Api&P=0&h=180', isVeg: true },
    { name: 'Chai', price: 50, image: 'https://tse4.mm.bing.net/th/id/OIP.lLlD26y5-xt2alxXhUn-JAHaE8?pid=Api&P=0&h=180', isVeg: true },
    { name: 'Coffee', price: 60, image: 'https://tse2.mm.bing.net/th/id/OIP.Y8H1brpvUjWSM1vLOuOp9gHaDt?pid=Api&P=0&h=180', isVeg: true },
    { name: 'Orange Juice', price: 100, image: 'https://tse1.mm.bing.net/th/id/OIP.9ZDCj1a85A9rxu3H5i0tBAHaHa?pid=Api&P=0&h=180', isVeg: true },
    { name: 'Apple Juice', price: 110, image: 'https://tse2.mm.bing.net/th/id/OIP.lXWXGV94K9O7qpK35aNI-gHaFy?pid=Api&P=0&h=180', isVeg: true },
  ],
  mocktails: [
    { name: 'Virgin Mojito', price: 120, image: 'https://tse2.mm.bing.net/th/id/OIP.AwPzmlFg5hIgmsYtYkDFWAHaLH?pid=Api&P=0&h=180', isVeg: true },
    { name: 'Strawberry Daiquiri', price: 130, image: 'https://tse1.mm.bing.net/th/id/OIP.Leuui7rTWfBECDV_5GzZKQHaLH?pid=Api&P=0&h=180', isVeg: true },
    { name: 'Blue Lagoon', price: 140, image: 'https://tse1.mm.bing.net/th/id/OIP.VdWqKpNcQSy0cE50bY_QrgHaHa?pid=Api&P=0&h=180', isVeg: true },
    { name: 'Shirley Temple', price: 110, image: 'https://tse1.mm.bing.net/th/id/OIP.jIsIgT6Ky80cqgv4ytHQHwHaHa?pid=Api&P=0&h=180', isVeg: true },
    { name: 'Pina Colada', price: 150, image: 'https://tse3.mm.bing.net/th/id/OIP.2Na-7m7iYjeIhAuYm8axdAHaLH?pid=Api&P=0&h=180', isVeg: true },
    { name: 'Fruit Punch', price: 100, image: 'https://tse4.mm.bing.net/th/id/OIP.E7FNd_bA9sB1b5xpC0iYvAHaLH?pid=Api&P=0&h=180', isVeg: true },
    { name: 'Cinderella', price: 125, image: 'https://tse4.mm.bing.net/th/id/OIP.GK43ED1yAahinczzek5k6gHaHa?pid=Api&P=0&h=180', isVeg: true },
    { name: 'Mango Mule', price: 135, image: 'https://tse2.mm.bing.net/th/id/OIP.Jvk6HNh76Wllz-xyIsCJ2QHaLG?pid=Api&P=0&h=180', isVeg: true },
    { name: 'Grape Raspberry Mocktail', price: 145, image: 'https://tse2.mm.bing.net/th/id/OIP.LwHg-nIJ3V1rGXda6fnRuwHaJZ?pid=Api&P=0&h=180', isVeg: true },
    { name: 'Fauxmosa', price: 115, image: 'https://tse1.mm.bing.net/th/id/OIP.-XAGewJrWgCeix1JIY3kSwHaEK?pid=Api&P=0&h=180', isVeg: true },
  ],
  soups: [
    { name: 'Tomato Soup', price: 90, image: 'https://tse3.mm.bing.net/th/id/OIP.GozP-2jQffHhwDaSGuptawHaLH?pid=Api&P=0&h=180', isVeg: true },
    { name: 'Mushroom Soup', price: 100, image: 'https://tse4.mm.bing.net/th/id/OIP.XfQZGHKqc0EzFidrOuP90QHaJ3?pid=Api&P=0&h=180', isVeg: true },
    { name: 'Hot and Sour Soup', price: 110, image: 'https://tse2.mm.bing.net/th/id/OIP.gFX1OqxaixtV1s9z3WkIsAHaKX?pid=Api&P=0&h=180', isVeg: true },
    { name: 'Sweet Corn Soup', price: 105, image: 'https://tse3.mm.bing.net/th/id/OIP.tQ2lpVxSZ0eJusLfGhsPcAHaLH?pid=Api&P=0&h=180', isVeg: true },
    { name: 'Manchow Soup', price: 120, image: 'https://tse1.mm.bing.net/th/id/OIP.KWQeK22-LIgvdbKEoxstmgHaHa?pid=Api&P=0&h=180', isVeg: true },
    { name: 'Cream of Chicken Soup', price: 130, image: 'https://tse3.mm.bing.net/th/id/OIP.5i47dvfmLqD3vDGzSasevgHaHa?pid=Api&P=0&h=180', isVeg: false },
    { name: 'Clear Vegetable Soup', price: 95, image: 'https://tse3.mm.bing.net/th/id/OIP.74ksW8tENKanpps1wcDu1AHaDQ?pid=Api&P=0&h=180', isVeg: true },
    { name: 'Lentil Soup', price: 85, image: 'https://tse1.mm.bing.net/th/id/OIP.8NMXT-w0XQg5QSDwpYZ11wHaLH?pid=Api&P=0&h=180', isVeg: true },
    { name: 'Broccoli Cheddar Soup', price: 115, image: 'https://tse3.mm.bing.net/th/id/OIP.D_lqmbvNyi6vF8zIm2IrLwHaLH?pid=Api&P=0&h=180', isVeg: true },
    { name: 'French Onion Soup', price: 140, image: 'https://tse4.mm.bing.net/th/id/OIP.h6fcbUwhXFVdhKbzKtQIAgHaLG?pid=Api&P=0&h=180', isVeg: true },
  ],
  rotis: [
    { name: 'Butter Naan', price: 50, image: 'https://tse2.mm.bing.net/th/id/OIP.Ob8ToxlZgvvG8-NmEruVlwHaJQ?pid=Api&P=0&h=180', isVeg: true },
    { name: 'Garlic Roti', price: 45, image: 'https://tse1.mm.bing.net/th/id/OIP.hSb0bEr7U_kSTYuDD9U1FgHaLH?pid=Api&P=0&h=180', isVeg: true },
    { name: 'Tandoori Roti', price: 40, image: 'https://tse2.mm.bing.net/th/id/OIP.FDwIw_jUWoMIWuuWBpxp2gHaFX?pid=Api&P=0&h=180', isVeg: true },
    { name: 'Plain Naan', price: 35, image: 'https://tse1.mm.bing.net/th/id/OIP.BmWzCYyeAaAcqB3aEM47GQHaHa?pid=Api&P=0&h=180', isVeg: true },
    { name: 'Laccha Paratha', price: 60, image: 'https://tse4.mm.bing.net/th/id/OIP.mHCKIADd9G9XZPig3fVFDAHaFj?pid=Api&P=0&h=180', isVeg: true },
    { name: 'Missi Roti', price: 55, image: 'https://tse4.mm.bing.net/th/id/OIP.RZ0mrhQN16ZzShJX_WD6pwHaHa?pid=Api&P=0&h=180', isVeg: true },
    { name: 'Rumali Roti', price: 50, image: 'https://tse3.mm.bing.net/th/id/OIP.aJF62DHu-CtGnFE43Oc_2QHaJ4?pid=Api&P=0&h=180', isVeg: true },
    { name: 'Bajra Roti', price: 65, image: 'https://tse3.mm.bing.net/th/id/OIP.ZJaOwcwqQrKhiXVJpbLZDAHaE8?pid=Api&P=0&h=180', isVeg: true },
    { name: 'Kulcha', price: 70, image: 'https://tse3.mm.bing.net/th/id/OIP.IEePbvFl5hXWy9OoDT8c3gHaHa?pid=Api&P=0&h=180', isVeg: true },
    { name: 'Garlic Naan', price: 55, image: 'https://tse2.mm.bing.net/th/id/OIP.9oo7H5iBbB0NMcN9JtOdCAHaLH?pid=Api&P=0&h=180', isVeg: true },
  ],
  fastfoods: [
    { name: 'French Fries', price: 100, image: 'https://tse3.mm.bing.net/th/id/OIP.9MM9v7VZhiUSGon_EapRuwHaFj?pid=Api&P=0&h=180', isVeg: true },
    { name: 'Burger', price: 150, image: 'https://tse1.mm.bing.net/th/id/OIP.gEOwFRXC7xWhPinUTtAxegHaHa?pid=Api&P=0&h=180', isVeg: false },
    { name: 'Pizza', price: 250, image: 'https://tse2.mm.bing.net/th/id/OIP.8No7LgYczYc66dDgftC_BwHaE8?pid=Api&P=0&h=180', isVeg: false },
    { name: 'Sandwich', price: 120, image: 'https://tse3.mm.bing.net/th/id/OIP.kAWp0WgZXm-hPwXGIAxyZAHaGe?pid=Api&P=0&h=180', isVeg: true },
    { name: 'Hot Dog', price: 110, image: 'https://tse1.mm.bing.net/th/id/OIP.Q3dzRclJm38KJ25p4VCyEAHaGa?pid=Api&P=0&h=180', isVeg: false },
    { name: 'Pasta', price: 180, image: 'https://tse2.mm.bing.net/th/id/OIP.jgVvC5M8r9zUdR-TGk6wwAHaLH?pid=Api&P=0&h=180', isVeg: true },
    { name: 'Nachos', price: 160, image: 'https://tse1.mm.bing.net/th/id/OIP.d18DLezYlXVmqRAOG8rtyAHaHa?pid=Api&P=0&h=180', isVeg: true },
    { name: 'Tacos', price: 170, image: 'https://tse1.mm.bing.net/th/id/OIP.KnlN7pmj9o0fTnpxNVLczAHaD4?pid=Api&P=0&h=180', isVeg: false },
    { name: 'Burrito', price: 190, image: 'https://tse1.mm.bing.net/th/id/OIP.QDUC3J0DRNXDA9QSpH0CawHaLH?pid=Api&P=0&h=180', isVeg: false },
    { name: 'Quesadilla', price: 180, image: 'https://tse2.mm.bing.net/th/id/OIP.uW-nfC0O9LRWkE6qQDdlIQHaHa?pid=Api&P=0&h=180', isVeg: false },
  ],
  scoops: [
    { name: 'Vanilla Scoop', price: 60, image: 'https://tse1.mm.bing.net/th/id/OIP.K_17hn8GR-frlGn1knYplAHaH0?pid=Api&P=0&h=180', isVeg: true },
    { name: 'Chocolate Scoop', price: 70, image: 'https://tse4.mm.bing.net/th/id/OIP.beYCCyW95jrzBOBGAe-5WQHaFP?pid=Api&P=0&h=180', isVeg: true },
    { name: 'Strawberry Scoop', price: 65, image: 'https://tse4.mm.bing.net/th/id/OIP.kCZLFaJIKdHhP3EI6RSD_QHaHa?pid=Api&P=0&h=180', isVeg: true },
    { name: 'Butterscotch Scoop', price: 75, image: 'https://tse3.mm.bing.net/th/id/OIP.wv4ymD9fSUatBbVpm3JDNgHaHa?pid=Api&P=0&h=180', isVeg: true },
    { name: 'Pista Scoop', price: 80, image: 'https://tse4.mm.bing.net/th/id/OIP.sV9s5zq-Ce0FbGnhACJ6NwHaFj?pid=Api&P=0&h=180', isVeg: true },
    { name: 'Black Currant Scoop', price: 85, image: 'https://tse4.mm.bing.net/th/id/OIP.f0BaPm0JzUfd1obx5dwWjwHaE8?pid=Api&P=0&h=180', isVeg: true },
    { name: 'Mango Scoop', price: 70, image: 'https://tse4.mm.bing.net/th/id/OIP.BcH8UeAWSMqq8gFMn1DVdwHaFW?pid=Api&P=0&h=180', isVeg: true },
    { name: 'Cookie Dough Scoop', price: 90, image: 'https://tse1.mm.bing.net/th/id/OIP.zXgZEdx7okiFvbIW0IKaygHaFT?pid=Api&P=0&h=180', isVeg: true },
    { name: 'Mint Chocolate Chip Scoop', price: 80, image: 'https://tse1.mm.bing.net/th/id/OIP._Qi-HGHS1cOYL7Q4jzRo2QHaHa?pid=Api&P=0&h=180', isVeg: true },
    { name: 'Coffee Scoop', price: 85, image: 'https://tse2.mm.bing.net/th/id/OIP.o-GKpTUwPcdebu0jDTju_wHaLH?pid=Api&P=0&h=180', isVeg: true },
  ],
};

const RestaurantApp = () => {
  // Login/Signup state
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [mobile, setMobile] = useState("");
  const [address, setAddress] = useState("");
  const [loginMessage, setLoginMessage] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [pendingAction, setPendingAction] = useState(null); // Store the action to perform after login
  const [showCredentials, setShowCredentials] = useState(false);
  const [generatedCredentials, setGeneratedCredentials] = useState({ username: '', password: '' });

  // Restaurant menu state
  const [cart, setCart] = useState([]);
  const [total, setTotal] = useState(0);
  const [paymentOptionsVisible, setPaymentOptionsVisible] = useState(false);
  const [activeMenu, setActiveMenu] = useState('starters');
  const [confirmationMessage, setConfirmationMessage] = useState('');
  const [notificationMessage, setNotificationMessage] = useState('');
  const [customerDetails, setCustomerDetails] = useState({
    name: '',
    email: '',
    phone: '',
    paymentCard: '', 
    paymentMethod: '', 
  });
  const [formErrors, setFormErrors] = useState({});
  const [showCartModal, setShowCartModal] = useState(false);
  const [showCheckoutModal, setShowCheckoutModal] = useState(false);
  
  // Search and filter state
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all'); // 'all', 'veg', 'non-veg'

  // Check if user is already logged in on component mount
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser) {
      setIsLoggedIn(true);
      setCurrentUser(storedUser);
    }
  }, []);

  // Handle Login
  const handleLogin = (e) => {
    e.preventDefault();
    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (
      storedUser &&
      storedUser.username === username &&
      storedUser.password === password
    ) {
      setLoginMessage(`✅ Welcome back, ${storedUser.firstName}!`);
      setIsLoggedIn(true);
      setCurrentUser(storedUser);
      
      // Close the modal
      setShowLoginModal(false);
      
      // Execute the pending action if there is one
      if (pendingAction) {
        pendingAction();
        setPendingAction(null);
      }
    } else {
      setLoginMessage("❌ Invalid username or password");
    }
  };

  // Handle Signup
  const handleSignup = (e) => {
    e.preventDefault();

    const generatedUsername = firstName.toLowerCase() + mobile.slice(-4);
    const generatedPassword = mobile.slice(-4);

    const user = {
      firstName,
      lastName,
      mobile,
      address,
      username: generatedUsername,
      password: generatedPassword,
    };

    localStorage.setItem("user", JSON.stringify(user));

    // Store generated credentials to display
    setGeneratedCredentials({
      username: generatedUsername,
      password: generatedPassword
    });

    // Show credentials
    setShowCredentials(true);
    
    // Auto-login after signup
    setIsLoggedIn(true);
    setCurrentUser(user);
    
    // Execute the pending action if there is one
    if (pendingAction) {
      pendingAction();
      setPendingAction(null);
    }

    // Clear signup fields
    setFirstName("");
    setLastName("");
    setMobile("");
    setAddress("");
  };

  // Handle Logout
  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentUser(null);
    setLoginMessage("");
    setShowCredentials(false);
    // Clear cart when logging out
    setCart([]);
    setTotal(0);
    setPaymentOptionsVisible(false);
  };

  // Function to check if user is logged in, and if not, show login modal
  const requireLogin = (action) => {
    if (isLoggedIn) {
      // If already logged in, execute the action
      action();
    } else {
      // If not logged in, store the action and show login modal
      setPendingAction(() => action);
      setShowLoginModal(true);
    }
  };

  // Restaurant menu functions
  const addToCart = (itemName, itemPrice) => {
    requireLogin(() => {
      setCart((prevCart) => {
        const existingItem = prevCart.find((item) => item.name === itemName);

        if (existingItem) {
          return prevCart.map((item) =>
            item.name === itemName
              ? { ...item, quantity: item.quantity + 1 }
              : item
          );
        } else {
          return [...prevCart, { name: itemName, price: itemPrice, quantity: 1 }];
        }
      });

      setTotal((prevTotal) => prevTotal + itemPrice);
    });
  };

  const removeFromCart = (itemName) => {
    setCart((prevCart) => {
      const updatedCart = prevCart.map((item) => {
        if (item.name === itemName) {
          return { ...item, quantity: item.quantity - 1 };
        }
        return item;
      }).filter((item) => item.quantity > 0); 

      return updatedCart;
    });

    const item = cart.find((item) => item.name === itemName);
    if (item) {
      setTotal((prevTotal) => prevTotal - item.price);
    }
  };

  const showPaymentOptions = () => {
    setShowCartModal(false);
    setShowCheckoutModal(true);
    setConfirmationMessage('');
    setNotificationMessage('');
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (type === 'radio') {
      setCustomerDetails((prevDetails) => ({
        ...prevDetails,
        paymentMethod: value, 
        paymentCard: '', 
      }));
      setFormErrors((prevErrors) => ({
        ...prevErrors,
        paymentCard: undefined,
      }));
    } else {
      setCustomerDetails((prevDetails) => ({
        ...prevDetails,
        [name]: value,
      }));
    }
  };

  const validateForm = () => {
    const errors = {};
    if (!customerDetails.name.trim()) {
      errors.name = 'Name is required';
    }
    if (!customerDetails.email.trim()) {
      errors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(customerDetails.email)) {
      errors.email = 'Email address is invalid';
    }
    if (!customerDetails.phone.trim()) {
      errors.phone = 'Phone number is required';
    }

    if (!customerDetails.paymentMethod) {
      errors.paymentMethod = 'Please select a payment method';
    } else if (customerDetails.paymentMethod === 'Credit Card' || customerDetails.paymentMethod === 'Paytm' || customerDetails.paymentMethod === 'Google Pay') {
      if (!customerDetails.paymentCard) {
        errors.paymentCard = `${customerDetails.paymentMethod} number/mobile number is required`;
      } else if (customerDetails.paymentMethod === 'Credit Card' && customerDetails.paymentCard.length < 16) {
        errors.paymentCard = 'Credit card number must be at least 16 digits';
      } else if ((customerDetails.paymentMethod === 'Paytm' || customerDetails.paymentMethod === 'Google Pay') && !/^\+91\d{10}$/.test(customerDetails.paymentCard)) {
        errors.paymentCard = 'Please enter a valid Indian mobile number (e.g., +91XXXXXXXXXX)';
      }
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const processOrder = () => {
    if (validateForm()) {
      let finalTotal = total;
      let discountPercentage = 0;
      let discountMessage = '';

      // Apply Discount Logic
      if (total >= 10000) {
        discountPercentage = 0.30;
        finalTotal = total * (1 - discountPercentage);
        discountMessage = `👑 WOW! You received a massive 30% discount! New total: ₹${finalTotal.toFixed(2)}`;
      } 
      else if (total >= 5000) {
        discountPercentage = 0.20;
        finalTotal = total * (1 - discountPercentage);
        discountMessage = `Congratulations! You received a 20% discount! New total: ₹${finalTotal.toFixed(2)}`;
      } 
      else if (total >= 2000) {
        discountPercentage = 0.15;
        finalTotal = total * (1 - discountPercentage);
        discountMessage = `Congratulations! You received a 15% discount! New total: ₹${finalTotal.toFixed(2)}`;
      }
      else if (total >= 1000) {
        discountPercentage = 0.10;
        finalTotal = total * (1 - discountPercentage);
        discountMessage = `Congratulations! You received a 10% discount! New total: ₹${finalTotal.toFixed(2)}`;
      }
      else if (total >= 500) {
        discountPercentage = 0.05;
        finalTotal = total * (1 - discountPercentage);
        discountMessage = `Congratulations! You received a 5% discount! New total: ₹${finalTotal.toFixed(2)}`;
      }
      else {
        discountMessage = `Order placed successfully! Total amount: ₹${total.toFixed(2)}. Spend ₹${(500 - total).toFixed(2)} more for a 5% discount!`;
      }
      
      const finalConfirmation = `Order Total: ₹${finalTotal.toFixed(2)}\n\n${discountMessage}`;
      alert(finalConfirmation);

      setConfirmationMessage(`Your order has been placed successfully! Final amount: ₹${finalTotal.toFixed(2)}`);
      setNotificationMessage('Notification sent to the restaurant owner email.');
      
      // Reset state variables
      setCart([]);
      setTotal(0);
      setPaymentOptionsVisible(false);
      setCustomerDetails({
        name: '',
        email: '',
        phone: '',
        paymentCard: '',
        paymentMethod: '',
      });
      setFormErrors({});
      setShowCheckoutModal(false);
      
      return finalTotal;
    } else {
      setConfirmationMessage('');
      setNotificationMessage('Please fill in all required details correctly.');
      return total;
    }
  };

  const handleMenuClick = (category) => {
    setActiveMenu(category);
    const element = document.getElementById(category);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const getCartItemQuantity = (itemName) => {
    const item = cart.find((cartItem) => cartItem.name === itemName);
    return item ? item.quantity : 0;
  };

  // Filter menu items based on search term and filter type
  const getFilteredMenuItems = () => {
    let filteredItems = { ...menuItems };
    
    // Filter by search term
    if (searchTerm) {
      Object.keys(filteredItems).forEach(category => {
        filteredItems[category] = filteredItems[category].filter(item =>
          item.name.toLowerCase().includes(searchTerm.toLowerCase())
        );
      });
    }
    
    // Filter by veg/non-veg
    if (filterType !== 'all') {
      Object.keys(filteredItems).forEach(category => {
        filteredItems[category] = filteredItems[category].filter(item =>
          filterType === 'veg' ? item.isVeg : !item.isVeg
        );
      });
    }
    
    return filteredItems;
  };

  // Styles
  const styles = {
    pageContainer: {
      fontFamily: 'Arial, sans-serif',
      margin: 0,
      padding: 0,
      backgroundImage: 'url("https://i.pinimg.com/736x/e2/fe/f7/e2fef7392685e47694f8ff49d5fdcea5.jpg")',
      backgroundSize: 'cover',
      backgroundPosition: 'center center',
      backgroundAttachment: 'fixed',
      color: '#333333',
      display: 'flex',
      flexDirection: 'column',
      minHeight: '100vh',
    },
    header: {
      backgroundColor: '#5D4037',
      color: 'white',
      textAlign: 'center',
      padding: '20px',
      fontSize: '12px',
      fontFamily: 'Sacramento, cursive',
      fontWeight: 'bold',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    headerH1: {
      margin: 0,
      fontSize: '2.5em',
    },
    headerH4: {
      margin: '5px 0 0',
      fontSize: '1.2em',
      fontWeight: 'normal',
    },
    userInfo: {
      display: 'flex',
      alignItems: 'center',
    },
    userGreeting: {
      color: 'white',
      fontWeight: 'bold',
      fontSize: '1.1em',
      marginRight: '10px',
    },
    logoutButton: {
      backgroundColor: '#DC3545',
      color: 'white',
      border: 'none',
      padding: '8px 15px',
      borderRadius: '5px',
      cursor: 'pointer',
      fontSize: '14px',
    },
    loginButton: {
      backgroundColor: '#4CAF50',
      color: 'white',
      border: 'none',
      padding: '8px 15px',
      borderRadius: '5px',
      cursor: 'pointer',
      fontSize: '14px',
    },
    searchContainer: {
      display: 'flex',
      justifyContent: 'center',
      padding: '15px',
      backgroundColor: 'rgba(93, 64, 55, 0.8)',
      gap: '10px',
    },
    searchInput: {
      width: '50%',
      padding: '10px',
      borderRadius: '5px',
      border: 'none',
      fontSize: '16px',
    },
    filterButtons: {
      display: 'flex',
      gap: '10px',
    },
    filterButton: {
      padding: '10px 15px',
      borderRadius: '5px',
      border: 'none',
      cursor: 'pointer',
      fontSize: '14px',
      fontWeight: 'bold',
      transition: 'background-color 0.3s',
    },
    filterButtonAll: {
      backgroundColor: filterType === 'all' ? '#4CAF50' : '#F5DEB3',
      color: filterType === 'all' ? 'white' : '#5D4037',
    },
    filterButtonVeg: {
      backgroundColor: filterType === 'veg' ? '#4CAF50' : '#F5DEB3',
      color: filterType === 'veg' ? 'white' : '#5D4037',
    },
    filterButtonNonVeg: {
      backgroundColor: filterType === 'non-veg' ? '#4CAF50' : '#F5DEB3',
      color: filterType === 'non-veg' ? 'white' : '#5D4037',
    },
    nav: {
      backgroundColor: '#F5DEB3',
      color: '#5D4037',
      overflow: 'hidden',
      display: 'flex',
      justifyContent: 'center',
      flexWrap: 'wrap',
      padding: '5px 0',
    },
    navLink: {
      color: '#5D4037',
      textDecoration: 'none',
      padding: '15px 25px',
      display: 'inline-block',
      fontWeight: 'bold',
      transition: 'background-color 0.3s ease',
      borderBottom: '3px solid transparent',
    },
    navLinkActive: {
      backgroundColor: '#D2B48C',
      borderBottom: '3px solid white',
    },
    container: {
      maxWidth: '1200px',
      margin: '20px auto',
      padding: '20px',
      display: 'grid',
      gridTemplateColumns: '3fr 1fr',
      gap: '20px',
    },
    menuSections: {
      display: 'flex',
      flexDirection: 'column',
      gap: '20px',
    },
    menuCategory: {
      backgroundColor: 'rgba(247, 246, 246, 0.9)',
      padding: '20px',
      borderRadius: '10px',
      boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
    },
    menuCategoryHeading: {
      borderBottom: '2px solid rgb(21, 182, 223)',
      paddingBottom: '10px',
      marginBottom: '20px',
      color: '#8B4513',
      fontSize: '1.8em',
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
    },
    vegNonVegIndicators: {
      display: 'flex',
      gap: '15px',
      marginLeft: 'auto',
      fontSize: '0.8em',
    },
    vegIndicator: {
      display: 'flex',
      alignItems: 'center',
      gap: '5px',
    },
    vegSymbol: {
      width: '16px',
      height: '16px',
      backgroundColor: '#4CAF50',
      borderRadius: '50%',
      display: 'inline-block',
    },
    nonVegSymbol: {
      width: '16px',
      height: '16px',
      backgroundColor: '#DC3545',
      borderRadius: '50%',
      display: 'inline-block',
    },
    menuItem: {
      display: 'flex',
      alignItems: 'center',
      marginBottom: '15px',
      padding: '10px',
      borderBottom: '1px solid #e0e0e0',
    },
    itemImage: {
      width: '120px',
      height: '120px',
      marginRight: '15px',
      borderRadius: '8px',
      objectFit: 'cover',
    },
    itemDetails: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      width: '100%',
    },
    itemName: {
      margin: 0,
      fontSize: '1.1em',
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
    },
    itemPrice: {
      color: '#28A745',
      fontWeight: 'bold',
    },
    addButton: {
      backgroundColor: '#5D4037',
      color: '#F5DEB3',
      padding: '8px 15px',
      border: 'none',
      borderRadius: '5px',
      cursor: 'pointer',
      fontSize: '14px',
      transition: 'background-color 0.3s ease',
    },
    addButtonHover: {
      backgroundColor: '#8D6E63', 
    },
    sidebar: {
      backgroundColor: '#5D4037',
      padding: '20px',
      borderRadius: '10px',
      position: 'sticky',
      top: '20px',
      height: 'fit-content',
      color: 'white',
      display: 'flex',
      flexDirection: 'column',
      gap: '20px',
    },
    cartContainer: {
      backgroundColor: '#F5DEB3',
      padding: '15px',
      border: '1px solid #ddd',
      borderRadius: '8px',
      color: '#5D4037',
      display: 'flex',
      flexDirection: 'column',
    },
    cartHeading: {
      borderBottom: '1px solid #8B4513', 
      paddingBottom: '10px',
      marginBottom: '15px',
      fontSize: '1.5em',
    },
    cartItemList: {
      listStyleType: 'none',
      padding: 0,
      maxHeight: '300px',
      overflowY: 'auto',
      flexGrow: 1,
    },
    cartItem: {
      padding: '8px 0',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    cartItemControls: {
      display: 'flex',
      alignItems: 'center',
    },
    quantityButton: {
      backgroundColor: '#6c757d',
      color: 'white',
      padding: '3px 8px',
      border: 'none',
      borderRadius: '4px',
      cursor: 'pointer',
      fontSize: '12px',
      margin: '0 5px',
    },
    quantityButtonAdd: {
      backgroundColor: '#28A745',
    },
    quantityButtonRemove: {
      backgroundColor: '#DC3545',
    },
    quantityDisplay: {
      minWidth: '25px',
      textAlign: 'center',
      fontWeight: 'bold',
    },
    cartTotal: {
      fontWeight: 'bold',
      marginTop: '15px',
      fontSize: '1.3em',
      borderTop: '1px solid #eee',
      paddingTop: '10px',
    },
    orderNowButton: {
      backgroundColor: '#FFC107',
      color: '#333',
      padding: '12px 20px',
      border: 'none',
      cursor: 'pointer',
      fontSize: '16px',
      width: '100%',
      marginTop: '15px',
      borderRadius: '5px',
      transition: 'background-color 0.3s ease',
    },
    orderNowButtonHover: {
      backgroundColor: '#e0a800',
    },
    paymentOptionsContainer: {
      backgroundColor: '#F5DEB3',
      padding: '20px',
      border: '1px solid #ddd',
      borderRadius: '8px',
      color: '#5D4037',
      display: 'flex',
      flexDirection: 'column',
    },
    paymentHeading: {
      marginBottom: '15px',
      fontSize: '1.3em',
      color: '#8B4513', 
    },
    formGroup: {
      marginBottom: '10px',
    },
    formLabel: {
      display: 'block',
      marginBottom: '5px',
      fontWeight: 'bold',
    },
    formInput: {
      width: 'calc(100% - 16px)',
      padding: '8px',
      border: '1px solid #ccc',
      borderRadius: '4px',
      boxSizing: 'border-box',
    },
    errorMessage: {
      color: 'red',
      fontSize: '0.8em',
      marginTop: '5px',
    },
    radioLabel: {
      display: 'flex',
      alignItems: 'center',
      marginBottom: '8px',
      cursor: 'pointer',
    },
    confirmPaymentButton: {
      backgroundColor: '#28A745',
      color: 'white',
      padding: '10px 20px',
      border: 'none',
      cursor: 'pointer',
      fontSize: '16px',
      width: '100%',
      marginTop: '10px',
      borderRadius: '5px',
      transition: 'background-color 0.3s ease',
    },
    confirmPaymentButtonHover: {
      backgroundColor: '#218838',
    },
    confirmationMessage: {
      color: 'yellow',
      fontWeight: 'bold',
      marginTop: '20px',
      textAlign: 'center',
      fontSize: '1.1em',
    },
    notificationMessage: {
      color: '#DC3545',
      fontWeight: 'bold',
      marginTop: '10px',
      textAlign: 'center',
      fontSize: '1.1em',
    },
    footer: {
      backgroundColor: '#5D4037',
      color: 'white',
      textAlign: 'center',
      padding: '20px',
      marginTop: 'auto',
    },
    footerText: {
      margin: 0,
    },
    hiddenCategory: {
      display: 'none',
    },
    input: {
      width: 'calc(100% - 16px)',
      padding: '8px',
      border: '1px solid #ccc',
      borderRadius: '4px',
      boxSizing: 'border-box',
      marginTop: '5px',
    },
    cartIconStyle: {
      position: 'fixed',
      top: '10px',
      right: '10px',
      backgroundColor: '#FFDAB9',
      color: 'white',
      padding: '10px 15px',
      borderRadius: '50%',
      cursor: 'pointer',
      zIndex: 1000,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: '50px',
      height: '50px',
      boxShadow: '0 2px 5px rgba(0,0,0,0.2)',
    },
    cartBadgeStyle: {
      position: 'absolute',
      top: '0px',
      right: '0px',
      backgroundColor: 'red',
      color: 'white',
      borderRadius: '50%',
      padding: '2px 6px',
      fontSize: '0.8em',
      fontWeight: 'bold',
    },
    // Modal styles
    modalOverlay: {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.7)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 1000,
    },
    modalContent: {
      backgroundColor: 'white',
      padding: '20px',
      borderRadius: '8px',
      width: '400px',
      maxWidth: '90%',
      boxShadow: '0 4px 8px rgba(0,0,0,0.2)',
    },
    modalHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '20px',
    },
    modalTitle: {
      margin: 0,
      color: '#5D4037',
    },
    closeButton: {
      background: 'none',
      border: 'none',
      fontSize: '1.5rem',
      cursor: 'pointer',
      color: '#5D4037',
    },
    loginForm: {
      display: 'flex',
      flexDirection: 'column',
    },
    inputStyle: {
      width: "100%",
      padding: "8px",
      borderRadius: "4px",
      border: "1px solid #ccc",
      marginBottom: '10px',
    },
    buttonStyle: {
      width: "100%",
      padding: "10px",
      backgroundColor: "#007bff",
      color: "white",
      border: "none",
      borderRadius: "4px",
      cursor: "pointer",
      marginBottom: '10px',
    },
    toggleButton: {
      background: "none",
      border: "none",
      color: "#007bff",
      cursor: "pointer",
      textDecoration: "underline",
    },
    messageStyle: {
      marginTop: "15px",
      color: "green",
      whiteSpace: "pre-line",
    },
    errorMessageStyle: {
      marginTop: "15px",
      color: "red",
      whiteSpace: "pre-line",
    },
    // Credentials display styles
    credentialsContainer: {
      backgroundColor: '#e8f5e9',
      border: '1px solid #4caf50',
      borderRadius: '8px',
      padding: '15px',
      margin: '15px 0',
      textAlign: 'center',
    },
    credentialsTitle: {
      color: '#2e7d32',
      fontWeight: 'bold',
      marginBottom: '10px',
      fontSize: '1.1em',
    },
    credentialsInfo: {
      backgroundColor: '#f1f8e9',
      padding: '10px',
      borderRadius: '5px',
      margin: '10px 0',
    },
    credentialsLabel: {
      fontWeight: 'bold',
      color: '#1b5e20',
    },
    credentialsValue: {
      fontFamily: 'monospace',
      backgroundColor: '#ffffff',
      padding: '5px',
      borderRadius: '3px',
      border: '1px dashed #4caf50',
      display: 'inline-block',
      margin: '5px 0',
    },
    noteText: {
      fontSize: '0.9em',
      color: '#666',
      fontStyle: 'italic',
      marginTop: '10px',
    },
    continueButton: {
      backgroundColor: '#4caf50',
      color: 'white',
      border: 'none',
      padding: '10px 20px',
      borderRadius: '5px',
      cursor: 'pointer',
      fontSize: '16px',
      width: '100%',
      marginTop: '15px',
    },
    // Cart Modal styles
    cartModalContent: {
      backgroundColor: 'white',
      padding: '20px',
      borderRadius: '8px',
      width: '90%',
      maxWidth: '800px',
      maxHeight: '90vh',
      overflowY: 'auto',
      boxShadow: '0 4px 8px rgba(0,0,0,0.2)',
    },
    cartModalHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '20px',
      borderBottom: '1px solid #eee',
      paddingBottom: '10px',
    },
    cartModalTitle: {
      margin: 0,
      color: '#5D4037',
      fontSize: '1.5em',
    },
    cartModalBody: {
      display: 'flex',
      flexDirection: 'column',
    },
    cartModalFooter: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: '20px',
      borderTop: '1px solid #eee',
      paddingTop: '10px',
    },
    cartModalTotal: {
      fontSize: '1.2em',
      fontWeight: 'bold',
      color: '#5D4037',
    },
    cartModalButton: {
      backgroundColor: '#FFC107',
      color: '#333',
      padding: '10px 20px',
      border: 'none',
      cursor: 'pointer',
      fontSize: '16px',
      borderRadius: '5px',
      transition: 'background-color 0.3s ease',
    },
    cartModalButtonHover: {
      backgroundColor: '#e0a800',
    },
    emptyCartMessage: {
      textAlign: 'center',
      padding: '20px',
      color: '#666',
    },
    // Checkout Modal styles
    checkoutModalContent: {
      backgroundColor: 'white',
      padding: '20px',
      borderRadius: '8px',
      width: '90%',
      maxWidth: '800px',
      maxHeight: '90vh',
      overflowY: 'auto',
      boxShadow: '0 4px 8px rgba(0,0,0,0.2)',
    },
    checkoutModalHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '20px',
      borderBottom: '1px solid #eee',
      paddingBottom: '10px',
    },
    checkoutModalTitle: {
      margin: 0,
      color: '#5D4037',
      fontSize: '1.5em',
    },
    checkoutModalBody: {
      display: 'flex',
      flexDirection: 'column',
    },
    checkoutSections: {
      display: 'flex',
      flexDirection: 'column',
      gap: '20px',
    },
    checkoutSection: {
      backgroundColor: '#F5DEB3',
      padding: '15px',
      borderRadius: '8px',
    },
    checkoutSectionTitle: {
      color: '#5D4037',
      fontSize: '1.2em',
      fontWeight: 'bold',
      marginBottom: '10px',
      borderBottom: '1px solid #8B4513',
      paddingBottom: '5px',
    },
    checkoutCartItems: {
      maxHeight: '200px',
      overflowY: 'auto',
    },
    checkoutCartItem: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '8px 0',
      borderBottom: '1px solid #eee',
    },
    checkoutCartItemDetails: {
      display: 'flex',
      alignItems: 'center',
    },
    checkoutCartItemName: {
      fontWeight: 'bold',
      marginRight: '10px',
    },
    checkoutCartItemPrice: {
      color: '#28A745',
    },
    checkoutCartItemQuantity: {
      backgroundColor: '#5D4037',
      color: 'white',
      padding: '2px 8px',
      borderRadius: '4px',
      fontSize: '0.9em',
    },
    checkoutTotal: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      fontSize: '1.2em',
      fontWeight: 'bold',
      marginTop: '10px',
      paddingTop: '10px',
      borderTop: '1px solid #8B4513',
    },
    checkoutTotalAmount: {
      color: '#5D4037',
    },
    checkoutForm: {
      display: 'flex',
      flexDirection: 'column',
      gap: '10px',
    },
    checkoutFormRow: {
      display: 'flex',
      gap: '15px',
    },
    checkoutFormColumn: {
      flex: 1,
    },
    checkoutPaymentMethods: {
      display: 'flex',
      flexDirection: 'column',
      gap: '10px',
    },
    checkoutPaymentMethod: {
      display: 'flex',
      alignItems: 'center',
      padding: '10px',
      border: '1px solid #ddd',
      borderRadius: '5px',
      cursor: 'pointer',
    },
    checkoutPaymentMethodSelected: {
      backgroundColor: '#e8f5e9',
      borderColor: '#4caf50',
    },
    checkoutPaymentMethodIcon: {
      fontSize: '1.5em',
      marginRight: '10px',
    },
    checkoutPaymentMethodDetails: {
      flex: 1,
    },
    checkoutPaymentMethodName: {
      fontWeight: 'bold',
      marginBottom: '5px',
    },
    checkoutPaymentMethodDescription: {
      fontSize: '0.9em',
      color: '#666',
    },
    checkoutModalFooter: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: '20px',
      borderTop: '1px solid #eee',
      paddingTop: '10px',
    },
    checkoutBackButton: {
      backgroundColor: '#6c757d',
      color: 'white',
      padding: '10px 20px',
      border: 'none',
      cursor: 'pointer',
      fontSize: '16px',
      borderRadius: '5px',
      transition: 'background-color 0.3s ease',
    },
    checkoutBackButtonHover: {
      backgroundColor: '#5a6268',
    },
    checkoutConfirmButton: {
      backgroundColor: '#28A745',
      color: 'white',
      padding: '10px 20px',
      border: 'none',
      cursor: 'pointer',
      fontSize: '16px',
      borderRadius: '5px',
      transition: 'background-color 0.3s ease',
    },
    checkoutConfirmButtonHover: {
      backgroundColor: '#218838',
    },
    noResultsMessage: {
      textAlign: 'center',
      padding: '20px',
      fontSize: '1.2em',
      color: '#666',
    },
    // Menu filter buttons in menu area
    menuFilterContainer: {
      display: 'flex',
      justifyContent: 'center',
      marginBottom: '20px',
      gap: '15px',
    },
    menuFilterButton: {
      padding: '10px 20px',
      borderRadius: '20px',
      border: 'none',
      cursor: 'pointer',
      fontSize: '16px',
      fontWeight: 'bold',
      transition: 'all 0.3s ease',
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
    },
    menuFilterButtonAll: {
      backgroundColor: filterType === 'all' ? '#4CAF50' : '#F5DEB3',
      color: filterType === 'all' ? 'white' : '#5D4037',
    },
    menuFilterButtonVeg: {
      backgroundColor: filterType === 'veg' ? '#4CAF50' : '#F5DEB3',
      color: filterType === 'veg' ? 'white' : '#5D4037',
    },
    menuFilterButtonNonVeg: {
      backgroundColor: filterType === 'non-veg' ? '#4CAF50' : '#F5DEB3',
      color: filterType === 'non-veg' ? 'white' : '#5D4037',
    },
    menuFilterIcon: {
      width: '20px',
      height: '20px',
      borderRadius: '50%',
      display: 'inline-block',
    },
    menuFilterVegIcon: {
      backgroundColor: '#4CAF50',
    },
    menuFilterNonVegIcon: {
      backgroundColor: '#DC3545',
    },
  };

  const filteredMenuItems = getFilteredMenuItems();

  return (
    <div style={styles.pageContainer}>
      <header style={styles.header}>
        <div>
          <h1 style={styles.headerH1}>HAMVI's Restaurant</h1>
          <h4 style={styles.headerH4}>A Complete Fine Dinning</h4>
        </div>
        <div style={styles.userInfo}>
          {isLoggedIn ? (
            <>
              <span style={styles.userGreeting}>Welcome, {currentUser.firstName}!</span>
              <button onClick={handleLogout} style={styles.logoutButton}>Logout</button>
            </>
          ) : (
            <button onClick={() => setShowLoginModal(true)} style={styles.loginButton}>Login/Sign Up</button>
          )}
        </div>
      </header>

      {/* Search and Filter Section */}
      <div style={styles.searchContainer}>
        <input
          type="text"
          placeholder="Search for food items..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={styles.searchInput}
        />
        <div style={styles.filterButtons}>
          <button
            style={{ ...styles.filterButton, ...styles.filterButtonAll }}
            onClick={() => setFilterType('all')}
          >
            All
          </button>
          <button
            style={{ ...styles.filterButton, ...styles.filterButtonVeg }}
            onClick={() => setFilterType('veg')}
          >
            Veg
          </button>
          <button
            style={{ ...styles.filterButton, ...styles.filterButtonNonVeg }}
            onClick={() => setFilterType('non-veg')}
          >
            Non-Veg
          </button>
        </div>
      </div>
      
      {/* Cart Icon/Summary at the top */}
      <div
        style={styles.cartIconStyle}
        onClick={() => setShowCartModal(true)}
        role="button"
        aria-label="View Cart"
      >
        <span style={{ fontSize: '1.5em' }}>🛒</span>
        <span style={styles.cartBadgeStyle}>
          {cart.reduce((acc, item) => acc + item.quantity, 0)}
        </span>
      </div>
      
      <nav style={styles.nav}>
        {Object.keys(menuItems).map((category) => (
          <a
            key={category}
            href={`#${category}`}
            onClick={(e) => {
              e.preventDefault();
              handleMenuClick(category);
            }}
            style={{
              ...styles.navLink,
              ...(activeMenu === category ? styles.navLinkActive : {}),
            }}
          >
            {category.charAt(0).toUpperCase() + category.slice(1)}
          </a>
        ))}
      </nav>
      
      <div style={styles.container}>
        <div style={styles.menuSections}>
          {/* Menu Filter Buttons in Menu Area */}
          <div style={styles.menuFilterContainer}>
            <button
              style={{ 
                ...styles.menuFilterButton, 
                ...styles.menuFilterButtonAll 
              }}
              onClick={() => setFilterType('all')}
            >
              All Items
            </button>
            <button
              style={{ 
                ...styles.menuFilterButton, 
                ...styles.menuFilterButtonVeg 
              }}
              onClick={() => setFilterType('veg')}
            >
              <span style={{ ...styles.menuFilterIcon, ...styles.menuFilterVegIcon }}></span>
              Vegetarian
            </button>
            <button
              style={{ 
                ...styles.menuFilterButton, 
                ...styles.menuFilterButtonNonVeg 
              }}
              onClick={() => setFilterType('non-veg')}
            >
              <span style={{ ...styles.menuFilterIcon, ...styles.menuFilterNonVegIcon }}></span>
              Non-Vegetarian
            </button>
          </div>

          {Object.keys(filteredMenuItems).map((category) => (
            <section
              key={category}
              id={category}
              style={{
                ...styles.menuCategory,
                ...(activeMenu !== category ? styles.hiddenCategory : {}),
              }}
            >
              <h2 style={styles.menuCategoryHeading}>
                {category.charAt(0).toUpperCase() + category.slice(1)}
                <div style={styles.vegNonVegIndicators}>
                  <div style={styles.vegIndicator}>
                    <span style={styles.vegSymbol}></span>
                    <span>Veg</span>
                  </div>
                  <div style={styles.vegIndicator}>
                    <span style={styles.nonVegSymbol}></span>
                    <span>Non-Veg</span>
                  </div>
                </div>
              </h2>
              {filteredMenuItems[category].length > 0 ? (
                filteredMenuItems[category].map((item) => (
                  <div key={item.name} style={styles.menuItem}>
                    <img src={item.image} alt={item.name} style={styles.itemImage} />
                    <div style={styles.itemDetails}>
                      <p style={styles.itemName}>
                        <span>{item.name}</span>
                        {item.isVeg ? (
                          <span style={styles.vegSymbol}></span>
                        ) : (
                          <span style={styles.nonVegSymbol}></span>
                        )}
                        <span> - <span style={styles.itemPrice}>₹{item.price}</span></span>
                      </p>
                      <button
                        onClick={() => addToCart(item.name, item.price)}
                        style={styles.addButton}
                        onMouseOver={(e) =>
                          (e.currentTarget.style.backgroundColor = styles.addButtonHover.backgroundColor)
                        }
                        onMouseOut={(e) =>
                          (e.currentTarget.style.backgroundColor = styles.addButton.backgroundColor)
                        }
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <p style={styles.noResultsMessage}>
                  No {filterType === 'veg' ? 'vegetarian' : filterType === 'non-veg' ? 'non-vegetarian' : ''} items found matching "{searchTerm}"
                </p>
              )}
            </section>
          ))}
        </div>

        {/* Sidebar for Cart and Payment */}
        <div style={styles.sidebar}>
          <div style={styles.cartContainer}>
            <h2 style={styles.cartHeading}>Your Cart</h2>
            <ul style={styles.cartItemList}>
              {cart.length > 0 ? (
                cart.map((cartItem) => (
                  <li key={cartItem.name} style={styles.cartItem}>
                    <span>{cartItem.name} - ₹{cartItem.price}</span>
                    <div style={styles.cartItemControls}>
                      <button
                        onClick={() => removeFromCart(cartItem.name)}
                        style={{ ...styles.quantityButton, ...styles.quantityButtonRemove }}
                        aria-label={`Remove ${cartItem.name}`}
                      >
                        -
                      </button>
                      <span style={styles.quantityDisplay}>{cartItem.quantity}</span>
                      <button
                        onClick={() => addToCart(cartItem.name, cartItem.price)}
                        style={{ ...styles.quantityButton, ...styles.quantityButtonAdd }}
                        aria-label={`Add ${cartItem.name}`}
                      >
                        +
                      </button>
                    </div>
                  </li>
                ))
              ) : (
                <p>Your cart is empty.</p>
              )}
            </ul>
            <p style={styles.cartTotal}>Total: ₹{total}</p>
            <button
              id="order-now"
              onClick={showPaymentOptions}
              style={styles.orderNowButton}
              disabled={cart.length === 0}
              onMouseOver={(e) =>
                (e.currentTarget.style.backgroundColor = styles.orderNowButtonHover.backgroundColor)
              }
              onMouseOut={(e) =>
                (e.currentTarget.style.backgroundColor = styles.orderNowButton.backgroundColor)
              }
            >
              Order Now
            </button>
          </div>

          <p id="confirmation" style={styles.confirmationMessage}>
            {confirmationMessage}
          </p>
          <p id="notification" style={styles.notificationMessage}>
            {notificationMessage}
          </p>
        </div>
      </div>

      {/* Cart Modal */}
      {showCartModal && (
        <div style={styles.modalOverlay}>
          <div style={styles.cartModalContent}>
            <div style={styles.cartModalHeader}>
              <h2 style={styles.cartModalTitle}>Your Cart</h2>
              <button 
                style={styles.closeButton} 
                onClick={() => setShowCartModal(false)}
              >
                &times;
              </button>
            </div>
            <div style={styles.cartModalBody}>
              {cart.length > 0 ? (
                <>
                  <ul style={styles.cartItemList}>
                    {cart.map((cartItem) => (
                      <li key={cartItem.name} style={styles.cartItem}>
                        <span>{cartItem.name} - ₹{cartItem.price}</span>
                        <div style={styles.cartItemControls}>
                          <button
                            onClick={() => removeFromCart(cartItem.name)}
                            style={{ ...styles.quantityButton, ...styles.quantityButtonRemove }}
                            aria-label={`Remove ${cartItem.name}`}
                          >
                            -
                          </button>
                          <span style={styles.quantityDisplay}>{cartItem.quantity}</span>
                          <button
                            onClick={() => addToCart(cartItem.name, cartItem.price)}
                            style={{ ...styles.quantityButton, ...styles.quantityButtonAdd }}
                            aria-label={`Add ${cartItem.name}`}
                          >
                            +
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                  <div style={styles.cartModalFooter}>
                    <p style={styles.cartModalTotal}>Total: ₹{total}</p>
                    <button
                      onClick={() => {
                        setShowCartModal(false);
                        showPaymentOptions();
                      }}
                      style={styles.cartModalButton}
                      onMouseOver={(e) =>
                        (e.currentTarget.style.backgroundColor = styles.cartModalButtonHover.backgroundColor)
                      }
                      onMouseOut={(e) =>
                        (e.currentTarget.style.backgroundColor = styles.cartModalButton.backgroundColor)
                      }
                    >
                      Proceed to Checkout
                    </button>
                  </div>
                </>
              ) : (
                <div style={styles.emptyCartMessage}>
                  <p>Your cart is empty.</p>
                  <p>Add items from the menu to get started!</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Checkout Modal */}
      {showCheckoutModal && (
        <div style={styles.modalOverlay}>
          <div style={styles.checkoutModalContent}>
            <div style={styles.checkoutModalHeader}>
              <h2 style={styles.checkoutModalTitle}>Checkout</h2>
              <button 
                style={styles.closeButton} 
                onClick={() => setShowCheckoutModal(false)}
              >
                &times;
              </button>
            </div>
            <div style={styles.checkoutModalBody}>
              <div style={styles.checkoutSections}>
                {/* Order Summary Section */}
                <div style={styles.checkoutSection}>
                  <h3 style={styles.checkoutSectionTitle}>Order Summary</h3>
                  <div style={styles.checkoutCartItems}>
                    {cart.map((cartItem) => (
                      <div key={cartItem.name} style={styles.checkoutCartItem}>
                        <div style={styles.checkoutCartItemDetails}>
                          <span style={styles.checkoutCartItemName}>{cartItem.name}</span>
                          <span style={styles.checkoutCartItemPrice}>₹{cartItem.price}</span>
                        </div>
                        <span style={styles.checkoutCartItemQuantity}>x{cartItem.quantity}</span>
                      </div>
                    ))}
                  </div>
                  <div style={styles.checkoutTotal}>
                    <span>Total:</span>
                    <span style={styles.checkoutTotalAmount}>₹{total}</span>
                  </div>
                </div>

                {/* Customer Details Section */}
                <div style={styles.checkoutSection}>
                  <h3 style={styles.checkoutSectionTitle}>Customer Details</h3>
                  <form style={styles.checkoutForm}>
                    <div style={styles.checkoutFormRow}>
                      <div style={styles.checkoutFormColumn}>
                        <label htmlFor="name" style={styles.formLabel}>
                          Name:
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={customerDetails.name}
                          onChange={handleInputChange}
                          style={styles.formInput}
                          placeholder="Enter your full name"
                          required
                        />
                        {formErrors.name && (
                          <span style={styles.errorMessage}>{formErrors.name}</span>
                        )}
                      </div>
                      <div style={styles.checkoutFormColumn}>
                        <label htmlFor="email" style={styles.formLabel}>
                          Email:
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={customerDetails.email}
                          onChange={handleInputChange}
                          style={styles.formInput}
                          placeholder="Enter your email address"
                          required
                        />
                        {formErrors.email && (
                          <span style={styles.errorMessage}>{formErrors.email}</span>
                        )}
                      </div>
                    </div>
                    <div style={styles.checkoutFormRow}>
                      <div style={styles.checkoutFormColumn}>
                        <label htmlFor="phone" style={styles.formLabel}>
                          Phone Number:
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={customerDetails.phone}
                          onChange={handleInputChange}
                          style={styles.formInput}
                          placeholder="Enter your phone number"
                          required
                        />
                        {formErrors.phone && (
                          <span style={styles.errorMessage}>{formErrors.phone}</span>
                        )}
                      </div>
                    </div>
                  </form>
                </div>

                {/* Payment Method Section */}
                <div style={styles.checkoutSection}>
                  <h3 style={styles.checkoutSectionTitle}>Payment Method</h3>
                  <div style={styles.checkoutPaymentMethods}>
                    <div 
                      style={{
                        ...styles.checkoutPaymentMethod,
                        ...(customerDetails.paymentMethod === 'Credit Card' ? styles.checkoutPaymentMethodSelected : {})
                      }}
                      onClick={() => handleInputChange({ target: { name: 'paymentMethod', value: 'Credit Card', type: 'radio' } })}
                    >
                      <span style={styles.checkoutPaymentMethodIcon}>💳</span>
                      <div style={styles.checkoutPaymentMethodDetails}>
                        <div style={styles.checkoutPaymentMethodName}>Credit Card</div>
                        <div style={styles.checkoutPaymentMethodDescription}>Pay with your credit card</div>
                      </div>
                    </div>
                    {customerDetails.paymentMethod === 'Credit Card' && (
                      <div style={styles.formGroup}>
                        <label htmlFor="paymentCard" style={styles.formLabel}>
                          Credit Card Number:
                        </label>
                        <input
                          type="text"
                          id="paymentCard"
                          name="paymentCard"
                          placeholder="Enter credit card number"
                          value={customerDetails.paymentCard || ''}
                          onChange={handleInputChange}
                          maxLength={16}
                          style={styles.input}
                        />
                        {formErrors.paymentCard && (
                          <span style={styles.errorMessage}>{formErrors.paymentCard}</span>
                        )}
                      </div>
                    )}

                    <div 
                      style={{
                        ...styles.checkoutPaymentMethod,
                        ...(customerDetails.paymentMethod === 'Paytm' ? styles.checkoutPaymentMethodSelected : {})
                      }}
                      onClick={() => handleInputChange({ target: { name: 'paymentMethod', value: 'Paytm', type: 'radio' } })}
                    >
                      <span style={styles.checkoutPaymentMethodIcon}>📱</span>
                      <div style={styles.checkoutPaymentMethodDetails}>
                        <div style={styles.checkoutPaymentMethodName}>Paytm</div>
                        <div style={styles.checkoutPaymentMethodDescription}>Pay with Paytm wallet</div>
                      </div>
                    </div>
                    {customerDetails.paymentMethod === 'Paytm' && (
                      <div style={styles.formGroup}>
                        <label htmlFor="paymentCard" style={styles.formLabel}>
                          Paytm Number:
                        </label>
                        <input
                          type="text"
                          id="paymentCard"
                          name="paymentCard"
                          placeholder="Enter mobile number +91......"
                          value={customerDetails.paymentCard || ''}
                          onChange={handleInputChange}
                          maxLength={13} 
                          style={styles.input}
                        />
                        {formErrors.paymentCard && (
                          <span style={styles.errorMessage}>{formErrors.paymentCard}</span>
                        )}
                      </div>
                    )}

                    <div 
                      style={{
                        ...styles.checkoutPaymentMethod,
                        ...(customerDetails.paymentMethod === 'Google Pay' ? styles.checkoutPaymentMethodSelected : {})
                      }}
                      onClick={() => handleInputChange({ target: { name: 'paymentMethod', value: 'Google Pay', type: 'radio' } })}
                    >
                      <span style={styles.checkoutPaymentMethodIcon}>📱</span>
                      <div style={styles.checkoutPaymentMethodDetails}>
                        <div style={styles.checkoutPaymentMethodName}>Google Pay</div>
                        <div style={styles.checkoutPaymentMethodDescription}>Pay with Google Pay</div>
                      </div>
                    </div>
                    {customerDetails.paymentMethod === 'Google Pay' && (
                      <div style={styles.formGroup}>
                        <label htmlFor="paymentCard" style={styles.formLabel}>
                          Google Pay Number:
                        </label>
                        <input
                          type="text"
                          id="paymentCard"
                          name="paymentCard"
                          placeholder="Enter mobile number +91......"
                          value={customerDetails.paymentCard || ''}
                          onChange={handleInputChange}
                          maxLength={13} 
                          style={styles.input}
                        />
                        {formErrors.paymentCard && (
                          <span style={styles.errorMessage}>{formErrors.paymentCard}</span>
                        )}
                      </div>
                    )}

                    <div 
                      style={{
                        ...styles.checkoutPaymentMethod,
                        ...(customerDetails.paymentMethod === 'Cash on delivery' ? styles.checkoutPaymentMethodSelected : {})
                      }}
                      onClick={() => handleInputChange({ target: { name: 'paymentMethod', value: 'Cash on delivery', type: 'radio' } })}
                    >
                      <span style={styles.checkoutPaymentMethodIcon}>💵</span>
                      <div style={styles.checkoutPaymentMethodDetails}>
                        <div style={styles.checkoutPaymentMethodName}>Cash on Delivery</div>
                        <div style={styles.checkoutPaymentMethodDescription}>Pay when you receive your order</div>
                      </div>
                    </div>
                  </div>
                  {formErrors.paymentMethod && (
                    <span style={styles.errorMessage}>{formErrors.paymentMethod}</span>
                  )}
                </div>
              </div>
            </div>
            <div style={styles.checkoutModalFooter}>
              <button
                onClick={() => {
                  setShowCheckoutModal(false);
                  setShowCartModal(true);
                }}
                style={styles.checkoutBackButton}
                onMouseOver={(e) =>
                  (e.currentTarget.style.backgroundColor = styles.checkoutBackButtonHover.backgroundColor)
                }
                onMouseOut={(e) =>
                  (e.currentTarget.style.backgroundColor = styles.checkoutBackButton.backgroundColor)
                }
              >
                Back to Cart
              </button>
              <button
                onClick={processOrder}
                style={styles.checkoutConfirmButton}
                onMouseOver={(e) =>
                  (e.currentTarget.style.backgroundColor = styles.checkoutConfirmButtonHover.backgroundColor)
                }
                onMouseOut={(e) =>
                  (e.currentTarget.style.backgroundColor = styles.checkoutConfirmButton.backgroundColor)
                }
              >
                Confirm Order
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Login/Signup Modal */}
      {showLoginModal && (
        <div style={styles.modalOverlay}>
          <div style={styles.modalContent}>
            <div style={styles.modalHeader}>
              <h2 style={styles.modalTitle}>{isLogin ? "Login" : "Sign Up"}</h2>
              <button 
                style={styles.closeButton} 
                onClick={() => {
                  setShowLoginModal(false);
                  setShowCredentials(false);
                }}
              >
                &times;
              </button>
            </div>

            {!showCredentials ? (
              <>
                <form onSubmit={isLogin ? handleLogin : handleSignup} style={styles.loginForm}>
                  {!isLogin && (
                    <>
                      <div>
                        <input
                          type="text"
                          placeholder="First Name"
                          value={firstName}
                          onChange={(e) => setFirstName(e.target.value)}
                          required
                          style={styles.inputStyle}
                        />
                      </div>

                      <div>
                        <input
                          type="text"
                          placeholder="Last Name"
                          value={lastName}
                          onChange={(e) => setLastName(e.target.value)}
                          required
                          style={styles.inputStyle}
                        />
                      </div>

                      <div>
                        <input
                          type="tel"
                          placeholder="Mobile Number"
                          value={mobile}
                          onChange={(e) => setMobile(e.target.value)}
                          pattern="[0-9]{10}"
                          title="Enter a 10-digit mobile number"
                          required
                          style={styles.inputStyle}
                        />
                      </div>

                      <div>
                        <textarea
                          placeholder="Address"
                          value={address}
                          onChange={(e) => setAddress(e.target.value)}
                          required
                          style={{
                            ...styles.inputStyle,
                            resize: "none",
                            height: "60px",
                          }}
                        />
                      </div>
                    </>
                  )}

                  {isLogin && (
                    <>
                      <div>
                        <input
                          type="text"
                          placeholder="Username"
                          value={username}
                          onChange={(e) => setUsername(e.target.value)}
                          required
                          style={styles.inputStyle}
                        />
                      </div>

                      <div>
                        <input
                          type="password"
                          placeholder="Password"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          required
                          style={styles.inputStyle}
                        />
                      </div>
                    </>
                  )}

                  <button type="submit" style={styles.buttonStyle}>
                    {isLogin ? "Login" : "Sign Up"}
                  </button>
                </form>

                {loginMessage && (
                  <p
                    style={
                      loginMessage.includes("✅") 
                        ? styles.messageStyle 
                        : styles.errorMessageStyle
                    }
                  >
                    {loginMessage}
                  </p>
                )}

                <p>
                  {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
                  <button
                    onClick={() => {
                      setIsLogin(!isLogin);
                      setLoginMessage("");
                    }}
                    style={styles.toggleButton}
                  >
                    {isLogin ? "Sign Up" : "Login"}
                  </button>
                </p>
              </>
            ) : (
              <div>
                <div style={styles.credentialsContainer}>
                  <h3 style={styles.credentialsTitle}>🎉 Account Created Successfully!</h3>
                  <p>Your login credentials have been generated:</p>
                  
                  <div style={styles.credentialsInfo}>
                    <p>
                      <span style={styles.credentialsLabel}>Username:</span>
                      <div style={styles.credentialsValue}>{generatedCredentials.username}</div>
                    </p>
                    <p>
                      <span style={styles.credentialsLabel}>Password:</span>
                      <div style={styles.credentialsValue}>{generatedCredentials.password}</div>
                    </p>
                  </div>
                  
                  <p style={styles.noteText}>
                    Please save these credentials for future logins. 
                    You have been automatically logged in.
                  </p>
                </div>
                
                <button 
                  onClick={() => {
                    setShowLoginModal(false);
                    setShowCredentials(false);
                  }} 
                  style={styles.continueButton}
                >
                  Continue to Menu
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      <footer style={styles.footer}>
        <p style={styles.footerText}>&copy; 2025 THE HAMVI's | All Rights Reserved</p>
      </footer>
    </div>
  );
};

export default RestaurantApp;