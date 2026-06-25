import React from "react";

interface HeaderProps {
  navigateToPage: (page: "home" | "shop" | "cart" | "checkout" | "blog" | "contact") => void;
}

const Header: React.FC<HeaderProps> = ({ navigateToPage }) => {
    return (
<header id="site-header" className="site-header header-v1 color-white">
      <div className="header-mobile">
        <div className="section-padding">
          <div className="section-container">
            <div className="row">
              <div className="col-xl-4 col-lg-4 col-md-4 col-sm-3 col-3 header-left">
                <div className="navbar-header">
                  <button type="button" id="show-megamenu" className="navbar-toggle" />
                </div>
              </div>
              <div className="col-xl-4 col-lg-4 col-md-4 col-sm-6 col-6 header-center">
                <div className="site-logo">
                  <a href="#" onClick={(e) => { e.preventDefault(); navigateToPage("home"); }}>
                    <img width={400} height={79} src="media/logo-white.png" alt="Mojuri – Jewelry Store HTML Template" />
                  </a>
                </div>
              </div>
              <div className="col-xl-4 col-lg-4 col-md-4 col-sm-3 col-3 header-right">
                <div className="mojuri-topcart dropdown">
                  <div className="dropdown mini-cart top-cart">
                    <div className="remove-cart-shadow" />
                    <a className="dropdown-toggle cart-icon" href="#" role="button" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                      <div className="icons-cart"><i className="icon-large-paper-bag" /><span className="cart-count">2</span></div>
                    </a>
                    <div className="dropdown-menu cart-popup">
                      <div className="cart-empty-wrap">
                        <ul className="cart-list">
                          <li className="empty">
                            <span>No products in the cart.</span>
                            <a className="go-shop" href="#" onClick={(e) => { e.preventDefault(); navigateToPage("shop"); }}>GO TO SHOP<i aria-hidden="true" className="arrow_right" /></a>
                          </li>
                        </ul>
                      </div>
                      <div className="cart-list-wrap">
                        <ul className="cart-list ">
                          <li className="mini-cart-item">
                            <a href="#" className="remove" title="Remove this item"><i className="icon_close" /></a>
                            <a href="#" onClick={(e) => { e.preventDefault(); navigateToPage("shop"); }} className="product-image"><img width={600} height={600} src="media/product/3.jpg" alt /></a>
                            <a href="#" onClick={(e) => { e.preventDefault(); navigateToPage("shop"); }} className="product-name">Twin Hoops</a>		
                            <div className="quantity">Qty: 1</div>
                            <div className="price">$150.00</div>
                          </li>
                          <li className="mini-cart-item">
                            <a href="#" className="remove" title="Remove this item"><i className="icon_close" /></a>													
                            <a href="#" onClick={(e) => { e.preventDefault(); navigateToPage("shop"); }} className="product-image"><img width={600} height={600} src="media/product/1.jpg" alt /></a>
                            <a href="#" onClick={(e) => { e.preventDefault(); navigateToPage("shop"); }} className="product-name">Medium Flat Hoops</a>
                            <div className="quantity">Qty: 1</div>
                            <div className="price">$100.00</div>						
                          </li>
                        </ul>
                        <div className="total-cart">
                          <div className="title-total">Total: </div>
                          <div className="total-price"><span>$250.00</span></div>
                        </div>
                        <div className="free-ship">
                          <div className="title-ship">Buy <strong>$400</strong> more to enjoy <strong>FREE Shipping</strong></div>
                          <div className="total-percent"><div className="percent" style={{width: '20%'}} /></div>
                        </div>
                        <div className="buttons">
                          <a href="#" onClick={(e) => { e.preventDefault(); navigateToPage("cart"); }} className="button btn view-cart btn-primary">View cart</a>
                          <a href="#" onClick={(e) => { e.preventDefault(); navigateToPage("checkout"); }} className="button btn checkout btn-default">Check out</a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="header-mobile-fixed">
          {/* Shop */}
          <div className="shop-page">
            <a href="#" onClick={(e) => { e.preventDefault(); navigateToPage("shop"); }}><i className="wpb-icon-shop" /></a>
          </div>
          {/* Login */}
          <div className="my-account">
            <div className="login-header">
              <a href="#" onClick={(e) => { e.preventDefault(); }}><i className="wpb-icon-user" /></a>
            </div>
          </div>
          {/* Search */}
          <div className="search-box">
            <div className="search-toggle"><i className="wpb-icon-magnifying-glass" /></div>
          </div>
          {/* Wishlist */}
          <div className="wishlist-box">
            <a href="#" onClick={(e) => { e.preventDefault(); }}><i className="wpb-icon-heart" /></a>
          </div>
        </div>
      </div>
      <div className="header-desktop">
        <div className="header-wrapper">
          <div className="section-padding">
            <div className="section-container large p-l-r">
              <div className="row">
                <div className="col-xl-3 col-lg-3 col-md-12 col-sm-12 col-12 header-left">
                  <div className="site-logo">
                    <a href="#" onClick={(e) => { e.preventDefault(); navigateToPage("home"); }}>
                      <img width={400} height={140} src="media/logo-white.png" alt="Mojuri – Jewelry Store HTML Template" />
                    </a>
                  </div>
                </div>
                <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12 col-12 text-center header-center">
                  <div className="site-navigation">
                    <nav id="main-navigation">
                      <ul id="menu-main-menu" className="menu">
                        <li className="level-0 menu-item menu-item-has-children current-menu-item">
                          <a href="#" onClick={(e) => { e.preventDefault(); navigateToPage("home"); }}><span className="menu-item-text">Home</span></a>
                          <ul className="sub-menu">
                            <li>
                              <a href="#" onClick={(e) => { e.preventDefault(); navigateToPage("home"); }}><span className="menu-item-text">Home Clean</span></a>
                            </li>
                            <li>
                              <a href="#" onClick={(e) => { e.preventDefault(); navigateToPage("home"); }}><span className="menu-item-text">Home Collection</span></a>
                            </li>
                            <li>
                              <a href="#" onClick={(e) => { e.preventDefault(); navigateToPage("home"); }}><span className="menu-item-text">Home Minimal</span></a>
                            </li>
                            <li>
                              <a href="#" onClick={(e) => { e.preventDefault(); navigateToPage("home"); }}><span className="menu-item-text">Home Modern</span></a>
                            </li>
                            <li>
                              <a href="#" onClick={(e) => { e.preventDefault(); navigateToPage("home"); }}><span className="menu-item-text">Home Parallax</span></a>
                            </li>
                            <li>
                              <a href="#" onClick={(e) => { e.preventDefault(); navigateToPage("home"); }}><span className="menu-item-text">Home Strong</span></a>
                            </li>
                            <li>
                              <a href="#" onClick={(e) => { e.preventDefault(); navigateToPage("home"); }}><span className="menu-item-text">Home Style</span></a>
                            </li>
                            <li>
                              <a href="#" onClick={(e) => { e.preventDefault(); navigateToPage("home"); }}><span className="menu-item-text">Home Unique</span></a>
                            </li>
                          </ul>
                        </li>
                        <li className="level-0 menu-item menu-item-has-children">
                          <a href="#" onClick={(e) => { e.preventDefault(); navigateToPage("shop"); }}><span className="menu-item-text">Shop</span></a>
                          <ul className="sub-menu">
                            <li className="level-1 menu-item menu-item-has-children">
                              <a href="#" onClick={(e) => { e.preventDefault(); navigateToPage("shop"); }}><span className="menu-item-text">Shop - Products</span></a>
                              <ul className="sub-menu">
                                <li>
                                  <a href="#" onClick={(e) => { e.preventDefault(); navigateToPage("shop"); }}><span className="menu-item-text">Shop Grid - Left Sidebar</span></a>
                                </li>
                                <li>
                                  <a href="#" onClick={(e) => { e.preventDefault(); navigateToPage("shop"); }}><span className="menu-item-text">Shop List - Left Sidebar</span></a>
                                </li>
                                <li>
                                  <a href="#" onClick={(e) => { e.preventDefault(); navigateToPage("shop"); }}><span className="menu-item-text">Shop Grid - Right Sidebar</span></a>
                                </li>
                                <li>
                                  <a href="#" onClick={(e) => { e.preventDefault(); navigateToPage("shop"); }}><span className="menu-item-text">Shop List - Right Sidebar</span></a>
                                </li>
                                <li>
                                  <a href="#" onClick={(e) => { e.preventDefault(); navigateToPage("shop"); }}><span className="menu-item-text">Shop Grid - No Sidebar</span></a>
                                </li>
                              </ul>
                            </li>
                            <li>
                              <a href="#" onClick={(e) => { e.preventDefault(); navigateToPage("shop"); }}><span className="menu-item-text">Shop Details</span></a>
                            </li>
                            <li>
                              <a href="#" onClick={(e) => { e.preventDefault(); navigateToPage("cart"); }}><span className="menu-item-text">Shop - Cart</span></a>
                            </li>
                            <li>
                              <a href="#" onClick={(e) => { e.preventDefault(); navigateToPage("checkout"); }}><span className="menu-item-text">Shop - Checkout</span></a>
                            </li>
                            <li>
                              <a href="#" onClick={(e) => { e.preventDefault(); navigateToPage("shop"); }}><span className="menu-item-text">Shop - Wishlist</span></a>
                            </li>
                          </ul>
                        </li>
                        <li className="level-0 menu-item menu-item-has-children mega-menu mega-menu-fullwidth align-center">
                          <a href="#" onClick={(e) => { e.preventDefault(); navigateToPage("blog"); }}><span className="menu-item-text">Blog</span></a>
                          <div className="sub-menu">
                            <div className="row">
                              <div className="col-md-5">
                                <div className="menu-section">
                                  <h2 className="sub-menu-title">Blog Category</h2>
                                  <ul className="menu-list">
                                    <li>
                                      <a href="#" onClick={(e) => { e.preventDefault(); navigateToPage("blog"); }}><span className="menu-item-text">Blog Grid - Left Sidebar</span></a>
                                    </li>
                                    <li>
                                      <a href="#" onClick={(e) => { e.preventDefault(); navigateToPage("blog"); }}><span className="menu-item-text">Blog Grid - Right Sidebar</span></a>
                                    </li>
                                    <li>
                                      <a href="#" onClick={(e) => { e.preventDefault(); navigateToPage("blog"); }}><span className="menu-item-text">Blog List - Left Sidebar</span></a>
                                    </li>
                                    <li>
                                      <a href="#" onClick={(e) => { e.preventDefault(); navigateToPage("blog"); }}><span className="menu-item-text">Blog List - Right Sidebar</span></a>
                                    </li>
                                    <li>
                                      <a href="#" onClick={(e) => { e.preventDefault(); navigateToPage("blog"); }}><span className="menu-item-text">Blog Grid - No Sidebar</span></a>
                                    </li>
                                  </ul>
                                </div>
                                <div className="menu-section">
                                  <h2 className="sub-menu-title">Blog Details</h2>
                                  <ul className="menu-list">
                                    <li>
                                      <a href="#" onClick={(e) => { e.preventDefault(); navigateToPage("blog"); }}><span className="menu-item-text">Blog Details - Left Sidebar</span></a>
                                    </li>
                                    <li>
                                      <a href="#" onClick={(e) => { e.preventDefault(); navigateToPage("blog"); }}><span className="menu-item-text">Blog Details - Right Sidebar</span></a>
                                    </li>
                                    <li>
                                      <a href="#" onClick={(e) => { e.preventDefault(); navigateToPage("blog"); }}><span className="menu-item-text">Blog Details - No Sidebar</span></a>
                                    </li>
                                  </ul>
                                </div>
                              </div>
                              <div className="col-md-7">
                                <div className="menu-section">
                                  <h2 className="sub-menu-title">Recent Posts</h2>
                                  <div className="block block-posts recent-posts p-t-5">
                                    <ul className="posts-list">
                                      <li className="post-item">
                                        <a href="#" onClick={(e) => { e.preventDefault(); navigateToPage("blog"); }} className="post-image">
                                          <img src="media/blog/1.jpg" />
                                        </a>
                                        <div className="post-content">
                                          <h2 className="post-title">
                                            <a href="#" onClick={(e) => { e.preventDefault(); navigateToPage("blog"); }}>
                                              Bridial Fair Collections 2023
                                            </a>
                                          </h2>
                                          <div className="post-time">
                                            <span className="post-date">May 30, 2022</span>
                                            <span className="post-comment">4 Comments</span>
                                          </div>
                                        </div>
                                      </li>
                                      <li className="post-item">
                                        <a href="#" onClick={(e) => { e.preventDefault(); navigateToPage("blog"); }} className="post-image">
                                          <img src="media/blog/2.jpg" />
                                        </a>
                                        <div className="post-content">
                                          <h2 className="post-title">
                                            <a href="#" onClick={(e) => { e.preventDefault(); navigateToPage("blog"); }}>
                                              Our Sterling Silver
                                            </a>
                                          </h2>
                                          <div className="post-time">
                                            <span className="post-date">Aug 24, 2022</span>
                                            <span className="post-comment">2 Comments</span>
                                          </div>
                                        </div>
                                      </li>
                                      <li className="post-item">
                                        <a href="#" onClick={(e) => { e.preventDefault(); navigateToPage("blog"); }} className="post-image">
                                          <img src="media/blog/3.jpg" />
                                        </a>
                                        <div className="post-content">
                                          <h2 className="post-title">
                                            <a href="#" onClick={(e) => { e.preventDefault(); navigateToPage("blog"); }}>
                                              Kitchen Inspired On Japanese
                                            </a>
                                          </h2>
                                          <div className="post-time">
                                            <span className="post-date">Dec 06, 2022</span>
                                            <span className="post-comment">1 Comment</span>
                                          </div>
                                        </div>
                                      </li>
                                    </ul>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </li>
                        <li className="level-0 menu-item menu-item-has-children">
                          <a href="#" onClick={(e) => { e.preventDefault(); }}><span className="menu-item-text">Pages</span></a>
                          <ul className="sub-menu">
                            <li>
                              <a href="#" onClick={(e) => { e.preventDefault(); }}><span className="menu-item-text">Login / Register</span></a>
                            </li>
                            <li>
                              <a href="#" onClick={(e) => { e.preventDefault(); }}><span className="menu-item-text">Forgot Password</span></a>
                            </li>
                            <li>
                              <a href="#" onClick={(e) => { e.preventDefault(); }}><span className="menu-item-text">My Account</span></a>
                            </li>
                            <li>
                              <a href="#" onClick={(e) => { e.preventDefault(); }}><span className="menu-item-text">About Us</span></a>
                            </li>
                            <li>
                              <a href="#" onClick={(e) => { e.preventDefault(); navigateToPage("contact"); }}><span className="menu-item-text">Contact</span></a>
                            </li>
                            <li>
                              <a href="#" onClick={(e) => { e.preventDefault(); }}><span className="menu-item-text">FAQ</span></a>
                            </li>
                            <li>
                              <a href="#" onClick={(e) => { e.preventDefault(); }}><span className="menu-item-text">Page 404</span></a>
                            </li>
                          </ul>
                        </li>
                        <li className="level-0 menu-item">
                          <a href="#" onClick={(e) => { e.preventDefault(); navigateToPage("contact"); }}><span className="menu-item-text">Contact</span></a>
                        </li>
                      </ul>
                    </nav>
                  </div>
                </div>
                <div className="col-xl-3 col-lg-3 col-md-12 col-sm-12 col-12 header-right">
                  <div className="header-page-link">
                    {/* Search */}
                    <div className="search-box">
                      <div className="search-toggle"><i className="icon-search" /></div>
                    </div>
                    {/* Login */}
                    <div className="login-header icon">
                      <a className="active-login" href="#" onClick={(e) => { e.preventDefault(); }}><i className="icon-user" /></a>
                      <div className="form-login-register">
                        <div className="box-form-login">
                          <div className="active-login" />
                          <div className="box-content">
                            <div className="form-login active">
                              <form id="login_ajax" method="post" className="login">
                                <h2>Sign in</h2>
                                <p className="status" />
                                <div className="content">
                                  <div className="username">
                                    <input type="text" required="required" className="input-text" name="username" id="username" placeholder="Your name" />
                                  </div>
                                  <div className="password">
                                    <input className="input-text" required="required" type="password" name="password" id="password" placeholder="Password" />
                                  </div>
                                  <div className="rememberme-lost">
                                    <div className="rememberme">
                                      <input name="rememberme" type="checkbox" id="rememberme" defaultValue="forever" />
                                      <label htmlFor="rememberme" className="inline">Remember me</label>
                                    </div>
                                    <div className="lost_password">
                                      <a href="#" onClick={(e) => { e.preventDefault(); }}>Lost your password?</a>
                                    </div>
                                  </div>
                                  <div className="button-login">
                                    <input type="submit" className="button" name="login" defaultValue="Login" />
                                  </div>
                                  <div className="button-next-reregister">Create An Account</div>
                                </div>						
                              </form>
                            </div>
                            <div className="form-register">
                              <form method="post" className="register">
                                <h2>REGISTER</h2>
                                <div className="content">
                                  <div className="email">
                                    <input type="email" className="input-text" placeholder="Email" name="email" id="reg_email" defaultValue />
                                  </div>
                                  <div className="password">
                                    <input type="password" className="input-text" placeholder="Password" name="password" id="reg_password" />
                                  </div>															
                                  <div className="button-register">
                                    <input type="submit" className="button" name="register" defaultValue="Register" />
                                  </div>
                                  <div className="button-next-login">Already has an account</div>
                                </div>
                              </form>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    {/* Wishlist */}
                    <div className="wishlist-box">
                      <a href="#" onClick={(e) => { e.preventDefault(); }}><i className="icon-heart" /></a>
                      <span className="count-wishlist">1</span>
                    </div>
                    {/* Cart */}
                    <div className="mojuri-topcart dropdown light">
                      <div className="dropdown mini-cart top-cart">
                        <div className="remove-cart-shadow" />
                        <a className="dropdown-toggle cart-icon" href="#" role="button" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                          <div className="icons-cart"><i className="icon-large-paper-bag" /><span className="cart-count">2</span></div>
                        </a>
                        <div className="dropdown-menu cart-popup">
                          <div className="cart-empty-wrap">
                            <ul className="cart-list">
                              <li className="empty">
                                <span>No products in the cart.</span>
                                <a className="go-shop" href="#" onClick={(e) => { e.preventDefault(); navigateToPage("shop"); }}>GO TO SHOP<i aria-hidden="true" className="arrow_right" /></a>
                              </li>
                            </ul>
                          </div>
                          <div className="cart-list-wrap">
                            <ul className="cart-list ">
                              <li className="mini-cart-item">
                                <a href="#" className="remove" title="Remove this item"><i className="icon_close" /></a>
                                <a href="#" onClick={(e) => { e.preventDefault(); navigateToPage("shop"); }} className="product-image"><img width={600} height={600} src="media/product/3.jpg" alt /></a>
                                <a href="#" onClick={(e) => { e.preventDefault(); navigateToPage("shop"); }} className="product-name">Twin Hoops</a>		
                                <div className="quantity">Qty: 1</div>
                                <div className="price">$150.00</div>
                              </li>
                              <li className="mini-cart-item">
                                <a href="#" className="remove" title="Remove this item"><i className="icon_close" /></a>													
                                <a href="#" onClick={(e) => { e.preventDefault(); navigateToPage("shop"); }} className="product-image"><img width={600} height={600} src="media/product/1.jpg" alt /></a>
                                <a href="#" onClick={(e) => { e.preventDefault(); navigateToPage("shop"); }} className="product-name">Medium Flat Hoops</a>
                                <div className="quantity">Qty: 1</div>
                                <div className="price">$100.00</div>						
                              </li>
                            </ul>
                            <div className="total-cart">
                              <div className="title-total">Total: </div>
                              <div className="total-price"><span>$250.00</span></div>
                            </div>
                            <div className="free-ship">
                              <div className="title-ship">Buy <strong>$400</strong> more to enjoy <strong>FREE Shipping</strong></div>
                              <div className="total-percent"><div className="percent" style={{width: '20%'}} /></div>
                            </div>
                            <div className="buttons">
                              <a href="#" onClick={(e) => { e.preventDefault(); navigateToPage("cart"); }} className="button btn view-cart btn-primary">View cart</a>
                              <a href="#" onClick={(e) => { e.preventDefault(); navigateToPage("checkout"); }} className="button btn checkout btn-default">Check out</a>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
    );
};
export default Header;