





export const sendCommentNotificationEmail = async (
  recipientEmail,
  recipientName,
  commenterName,
  postUrl,
  commentContent
)=>{
  const recipient =[{email}];

  try{
    const response = await mailtrapClient.send({
      from: RTCRtpSender,
      to: recipient,
      subject: "New Comment On Your Post",
      html: createCommentNotificationEmailTemplate(recipientName, commenterName, postUrl, commentContent),
      category:"comment_notification",
    })
    console.log("Comment Notification Email sent successfully",response);
  } catch(error){
    throw error
  }
}