const resetPasswordTemplate = (link) => {
    return `
        <h2>Reset Password </h2>
        <p> Click below to reset password</p>
        <a href="${link}"><button style="background: cyan; color: black; padding:5px;" >Reset Password</button></a>
    `
}

module.exports = resetPasswordTemplate;