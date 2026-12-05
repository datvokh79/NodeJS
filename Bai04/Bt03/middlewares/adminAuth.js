
function adminAuth(req, res, next) {
    if (req.session && req.session.isAdmin === true) {
        return next();
    }

    return res.status(403).render("403", {
        title: "PULSE - Access Denied",
        pageHeading: "Từ chối truy cập",
        activePage: "admin"
    });
}

module.exports = adminAuth;
